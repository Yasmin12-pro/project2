from django.urls import path
from .views import user_posts, register,login, post_knowledge, feed_knowledge, knowledge_detail, delete_knowledge, search_knowledge

urlpatterns = [
    path('user-posts/<str:email>/', user_posts),
    path('register/', register),
    path('login/', login),
    path('post-knowledge/', post_knowledge),
    path('feed-knowledge/', feed_knowledge),
    path('knowledge-detail/<int:id>/', knowledge_detail),  
    path('delete-knowledge/<int:id>/', delete_knowledge),
    path("search-knowledge/", search_knowledge),
]