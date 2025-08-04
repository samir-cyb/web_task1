from django.shortcuts import render, redirect
from .models import Student

def index(request):
    if request.method == 'POST':
        name = request.POST.get('name')
        student_id = request.POST.get('student_id')
        department = request.POST.get('department')
        
        if name and student_id and department:
            Student.objects.create(
                name=name,
                student_id=student_id,
                department=department
            )
            return redirect('index')
    
    students = Student.objects.all().order_by('-created_at')
    return render(request, 'index.html', {'students': students})