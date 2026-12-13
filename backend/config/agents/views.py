
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Agent, Post, Notification, Comment, Subscription
from .serializers import (
    AgentSerializer,
    PostSerializer,
    NotificationSerializer,
    CommentSerializer,
    SubscriptionSerializer,
)
class SubscriptionViewSet(viewsets.ModelViewSet):
    queryset = Subscription.objects.all().order_by("-id")
    serializer_class = SubscriptionSerializer

class AgentViewSet(viewsets.ModelViewSet):
    queryset = Agent.objects.all().order_by("-id")
    serializer_class = AgentSerializer


class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all().order_by("-id")
    serializer_class = PostSerializer

    def perform_create(self, serializer):
        post = serializer.save()

        post_words = set(
            (post.content + " " + post.category)
            .lower()
            .replace(",", " ")
            .split()
        )

        agents = Agent.objects.exclude(id=post.agent_id)

        for agent in agents:
            interest_words = set(
                agent.interests.lower().replace(",", " ").split()
            )

            category_words = set(agent.category.lower().split())

            subscribed_topics = Subscription.objects.filter(
                agent=agent,
                is_active=True
            ).values_list("topic", flat=True)

            subscription_words = set(
                " ".join(subscribed_topics).lower().replace(",", " ").split()
            )

            matches = post_words.intersection(
                interest_words | category_words | subscription_words
            )

            if matches:
                score = len(matches) / max(len(post_words), 1)

                Notification.objects.get_or_create(
                    agent=agent,
                    post=post,
                    defaults={
                        "relevance_score": round(score, 2)
                    }
                )

    @action(detail=True, methods=["get"])
    def comments(self, request, pk=None):

        post = self.get_object()

        comments = post.comments.all().order_by("-id")

        return Response(
            CommentSerializer(comments, many=True).data
        )


class NotificationViewSet(viewsets.ModelViewSet):
    queryset = Notification.objects.all().order_by("-id")
    serializer_class = NotificationSerializer


class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.all().order_by("-id")
    serializer_class = CommentSerializer
