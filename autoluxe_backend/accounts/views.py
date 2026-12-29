from .serializers import UserSerializer, RegisterSerilizer, LoginSerializer
from rest_framework import generics
from rest_framework.views import APIView
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken


class UserView(APIView):
    permission_classes = (IsAuthenticated, )
    def get(self, request):
        user = request.user
        user_serializer = UserSerializer(user)
        return Response({
            'user': user_serializer.data
        }, status=200)

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (AllowAny, )
    serializer_class = RegisterSerilizer

class LoginView(generics.GenericAPIView):
    serializer_class = LoginSerializer
    permission_classes = (AllowAny, )
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        email = serializer.validated_data['email'].strip().lower()
        password = serializer.validated_data['password']
        
        user_obj = User.objects.filter(email__iexact=email).first()
        if user_obj is None:
            return Response({'detail': 'Invalid credentials'}, status=status.HTTP_401_UnAUTHORIZED)
        
        user = authenticate(request, username=user_obj.username, password=password)
        if user is None:
            return Response({'detail': 'Invalid credentials'}, status=status.HTTP_401_UnAUTHORIZED)
        
        refresh = RefreshToken.for_user(user)
        user_serializer = UserSerializer(user)
        return Response({
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'user': user_serializer.data
        })