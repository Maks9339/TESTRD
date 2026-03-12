var UserRole = {
    Admin: 'Admin',
    Teacher: 'Teacher',
    Student: 'Student'
};

function displayInfo(user) {
    switch (user.role) {
        case UserRole.Admin:
            console.log("Пользователь " + user.name + " имеет роль Администратора.");
            break;
        case UserRole.Teacher:
            console.log("Пользователь " + user.name + " имеет роль Учителя.");
            break;
        case UserRole.Student:
            console.log("Пользователь " + user.name + " имеет роль Студента.");
            break;
    }
}

var CourseManager = (function () {
    function CourseManager() {
        this.courses = [];
    }
    CourseManager.prototype.addCourse = function (course) {
        this.courses.push(course);
    };
    CourseManager.prototype.removeCourse = function (id) {
        var index = this.courses.findIndex(function (c) { return c.id === id; });
        if (index !== -1) {
            this.courses.splice(index, 1);
        }
    };
    return CourseManager;
}());

var users = [
    { id: 1, name: 'Ерасыл', role: UserRole.Admin },
    { id: 2, name: 'Ернур', role: UserRole.Teacher },
    { id: 3, name: 'Даян', role: UserRole.Student }
];

document.addEventListener('DOMContentLoaded', function() {
    var myManager = new CourseManager();
    var tableBody = document.getElementById('course-table-body');
    var userGrid = document.getElementById('user-list');

    function updateUI() {
        tableBody.innerHTML = '';
        myManager.courses.forEach(function(course) {
            var tr = document.createElement('tr');
            tr.innerHTML = '<td>' + course.id + '</td><td>' + course.title + '</td><td>' + course.description + '</td>';
            var tdAction = document.createElement('td');
            var delBtn = document.createElement('button');
            delBtn.className = 'btn-del';
            delBtn.textContent = 'Удалить';
            delBtn.onclick = function() {
                myManager.removeCourse(course.id);
                updateUI();
            };
            tdAction.appendChild(delBtn);
            tr.appendChild(tdAction);
            tableBody.appendChild(tr);
        });
    }

    users.forEach(function(user) {
        var div = document.createElement('div');
        div.className = 'user-item role-' + user.role.toLowerCase();
        div.innerHTML = '<strong>' + user.name + '</strong><br><small>' + user.role + '</small>';
        userGrid.appendChild(div);
        displayInfo(user);
    });

    document.getElementById('addBtn').onclick = function() {
        var title = document.getElementById('cTitle').value;
        var desc = document.getElementById('cDesc').value;
        if(title) {
            myManager.addCourse({ id: Date.now(), title: title, description: desc });
            updateUI();
            document.getElementById('cTitle').value = '';
            document.getElementById('cDesc').value = '';
        }
    };

    myManager.addCourse({ id: 101, title: "TypeScript Basics", description: "Изучаем основы типизации" });
    myManager.addCourse({ id: 102, title: "React Deep Dive", description: "Погружение в компоненты" });
    updateUI();
});