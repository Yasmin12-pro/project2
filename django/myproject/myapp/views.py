from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Users
from .models import Knowledge
from .serializers import KnowledgeSerializer

@api_view(['GET'])
def user_posts(request, email):
    posts = Knowledge.objects.filter(email=email)
    serializer = KnowledgeSerializer(posts, many=True)
    return Response(serializer.data)
    
@api_view(['POST'])
def register(request):

    name = request.data.get('name')
    email = request.data.get('email')
    password = request.data.get('password')
    role = request.data.get('role')

    if Users.objects.filter(email=email).exists():
        return Response({
            "success": False,
            "message": "Email already registered"
        })

    Users.objects.create(
        name=name,
        email=email,
        password=password,
        role=role
    )

    return Response({
        "success": True
    })

@api_view(['POST'])
def login(request):
    email = request.data.get('email')
    password = request.data.get('password')

    print("EMAIL:", email)
    print("PASSWORD:", password)

    try:
        user = Users.objects.get(email=email, password=password)
        print("USER FOUND ✅")
        return Response({"status": "success"})
    except Users.DoesNotExist:
        print("USER NOT FOUND ❌")
        return Response({"status": "error"})
        
@api_view(['POST'])
def post_knowledge(request):

    serializer = KnowledgeSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Knowledge posted successfully"})

    return Response(serializer.errors)

@api_view(['GET'])
def feed_knowledge(request):
    knowledge = Knowledge.objects.all()
    serializer = KnowledgeSerializer(knowledge, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def update_user_profile(request):
    user_id = request.data.get('userId')
    name = request.data.get('name')
    email = request.data.get('email')
    password = request.data.get('password')

    from django.contrib.auth.models import User
    try:
        user = User.objects.get(id=user_id)
        user.first_name = name
        user.email = email
        if password:
            user.set_password(password)  # safe
        user.save()
        return Response({"success": True})
    except User.DoesNotExist:
        return Response({"success": False, "error": "User not found"})
        
@api_view(['GET'])
def knowledge_detail(request, id):
    try:
        k = Knowledge.objects.get(id=id)
        data = {
            "id": k.id,
            "title": k.title,
            "category": k.category,
            "description": k.description,
            "amount_type": k.amount_type,
            "amount": k.amount
        }
        return Response(data)
    except Knowledge.DoesNotExist:
        return Response({"error": "Not Found"}, status=404)


@api_view(['GET'])
def search_knowledge(request):
    search = request.GET.get('search', '')
    user_id = request.GET.get('userId') 

    knowledge = Knowledge.objects.all()
    if user_id:
        knowledge = knowledge.filter(user_id=user_id)
    if search:
        knowledge = knowledge.filter(title__icontains=search)

    serializer = KnowledgeSerializer(knowledge, many=True)
    return Response({"data": serializer.data})

@api_view(['DELETE'])
def delete_knowledge(request, id):
    try:
        knowledge = Knowledge.objects.get(id=id)
        knowledge.delete()
        return Response({"message": "Knowledge deleted successfully"})
    except Knowledge.DoesNotExist:
        return Response({"error": "Knowledge not found"}, status=404)



