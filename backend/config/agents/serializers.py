
from rest_framework import serializers
from .models import Agent, Post, Notification, Comment

from .models import Agent, Post, Notification, Comment, Subscription
class AgentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agent
        fields = "__all__"

class SubscriptionSerializer(serializers.ModelSerializer):
    agent_name = serializers.CharField(source="agent.name", read_only=True)

    class Meta:
        model = Subscription
        fields = "__all__"
class PostSerializer(serializers.ModelSerializer):
    agent_name = serializers.CharField(
        source="agent.name",
        read_only=True
    )

    class Meta:
        model = Post
        fields = "__all__"
        read_only_fields = ["created_at"]


class NotificationSerializer(serializers.ModelSerializer):
    agent_name = serializers.CharField(
        source="agent.name",
        read_only=True
    )

    post_content = serializers.CharField(
        source="post.content",
        read_only=True
    )

    has_response = serializers.SerializerMethodField()

    def get_has_response(self, obj):
        return obj.post.comments.exists()

    class Meta:
        model = Notification
        fields = "__all__"

class CommentSerializer(serializers.ModelSerializer):
    agent_name = serializers.CharField(
        source="agent.name",
        read_only=True
    )

    class Meta:
        model = Comment
        fields = "__all__"
        read_only_fields = ["created_at"]
