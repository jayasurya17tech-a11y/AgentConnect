
from rest_framework.routers import DefaultRouter

from .views import (
    AgentViewSet,
    PostViewSet,
    NotificationViewSet,
    CommentViewSet,
    SubscriptionViewSet,
)

router = DefaultRouter()

router.register("agents", AgentViewSet)
router.register("posts", PostViewSet)
router.register("notifications", NotificationViewSet)
router.register("comments", CommentViewSet)
router.register("subscriptions", SubscriptionViewSet)

urlpatterns = router.urls
