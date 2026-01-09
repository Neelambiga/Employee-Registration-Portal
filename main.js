angular.module("mainapp", [])
.controller("maincontroller", function($http, $scope,$location) {
  $scope.contacts = [];

  console.log($scope.contacts);
 
  // define the getAllData function
  $scope.getAllData = function() {
    $http.get("http://localhost:3001/getAllData")
      .then(function(res) {
        $scope.contacts = res.data;
        
        
      })
      .catch(function(err) {
        console.log(err);
      });
  };

  // call getAllData when the controller is initialized
  $scope.getAllData();
  $scope.add = function() {
    $scope.message = "add";
    alert('value added')
    $scope.contacts.push({
      id: $scope.id,
      name: $scope.name,
      email: $scope.email,
      age: $scope.age,
      gender: $scope.gender,
      mobile: $scope.mobile ,
      location:$scope.location,
      designation:$scope.designation,
      department:$scope.department,
      salary:$scope.salary,
      joiningdate:$scope.joiningdate
    });
    console.log(" ", $scope.contacts);

    let variblename = {
      id: $scope.id,
      name: $scope.name,
      email: $scope.email,
      age: $scope.age,
      gender: $scope.gender,
      mobile: $scope.mobile,
      location:$scope.location,
      designation:$scope.designation,
      department:$scope.department,
      salary:$scope.salary,
      joiningdate:$scope.joiningdate
    };

    console.log(variblename);

    $http.post("http://localhost:3001/post", variblename)
      .then(function(res) {
        $scope.data = res.data;
        $scope.id = null;
        $scope.name = '';
        $scope.email = '';
        $scope.age = null;
        $scope.gender = '';
        $scope.mobile = null;
        $scope.location = '';
        $scope.designation = '';
        $scope.department = '';
        $scope.salary = null;
        $scope.joiningdate = '';
        // update the contacts array with the newly added data
        $scope.getAllData();
      })
      .catch(function(err) {
        console.log(err);
      });
  };


  $scope.delete = function(id) {
    if(confirm("Are you sure you want to delete?"))
    $http.delete("http://localhost:3001/del/" + id)
      .then(function(res) {
        
        $scope.data = res.data;
        
      
        // update the contacts array with the remaining data after delete
        $scope.getAllData();
      })
      .catch(function(err) {
        console.log(err);
      });
  };

  $scope.fetch = function(id) {
    if ($scope.selectedId) {
    $http.get("http://localhost:3001/fetch/" +id )
      .then(function(res) {
        $scope.data = res.data;
        $scope.id = null;
        $scope.name = '';
        $scope.email = '';
        $scope.age = null;
        $scope.gender = '';
        $scope.mobile = null;
        $scope.location = '';
        $scope.designation = '';
        $scope.department = '';
        $scope.salary = null;
        $scope.joiningdate = '';
      })
      .catch(function(err) {
        console.log(err);
      });
    };
  };

 
  function select(id) {
    for (let i = 0; i < $scope.contacts.length; i++) {
      if ($scope.contacts[i].id == id) {
        return i;
      }
    }
    return -1;
  }
  
  $scope.edit = function(id) {
    let index = select(id);
    let x = $scope.contacts[index];
    localStorage.setItem('id', x.id);
    localStorage.setItem('name', x.name);
    localStorage.setItem('email', x.email);
    localStorage.setItem('age', x.age);
    localStorage.setItem('gender', x.gender);
    localStorage.setItem('mobile', x.mobile);
    localStorage.setItem('location', x.location);
    localStorage.setItem('designation', x.designation);
    localStorage.setItem('department', x.department);
    localStorage.setItem('salary', x.salary);
    localStorage.setItem('joiningdate', x.joiningdate);
    // and so on for other variables
    window.location.href = 'index.html';
      $scope.id = parseInt(localStorage.getItem('id'));
      $scope.name = localStorage.getItem('name');
      $scope.email = localStorage.getItem('email');
      $scope.age = parseInt(localStorage.getItem('age'));
      $scope.gender = localStorage.getItem('gender');
      $scope.mobile = parseInt(localStorage.getItem('mobile'));
      $scope.location = localStorage.getItem('location');
      $scope.department = localStorage.getItem('department');
      $scope.designation = localStorage.getItem('designation');
      $scope.salary = parseInt(localStorage.getItem('salary'));
      $scope.joiningdate = localStorage.getItem('joiningdate');
    
  };
  $scope.id = parseInt(localStorage.getItem('id'));
  $scope.name = localStorage.getItem('name');
  $scope.email = localStorage.getItem('email');
  $scope.age = parseInt(localStorage.getItem('age'));
  $scope.gender = localStorage.getItem('gender');
  $scope.mobile = parseInt(localStorage.getItem('mobile'));
  $scope.location = localStorage.getItem('location');
  $scope.department = localStorage.getItem('department');
  $scope.designation = localStorage.getItem('designation');
  $scope.salary = parseInt(localStorage.getItem('salary'));
  $scope.joiningdate = localStorage.getItem('joiningdate');

  $scope.update = function(id) {
    alert("updated")
    
    let variblename = {
      id: $scope.id,
      name: $scope.name,
      age: $scope.age,
      email: $scope.email,
      gender: $scope.gender,
      mobile: $scope.mobile,
      location:$scope.location, 
      designation:$scope.designation,
      department:$scope.department,
      salary:$scope.salary,
      joiningdate:$scope.joiningdate
    };
    $http.put("http://localhost:3001/update/" + id, variblename)
      .then(function(res) {
        $scope.data = res.data;
        $scope.id = null;
        $scope.name = '';
        $scope.email = '';
        $scope.age = null;
        $scope.gender = '';
        $scope.mobile = null;
        $scope.location = '';
        $scope.designation = '';
        $scope.department = '';
        $scope.salary = null;
        $scope.joiningdate = '';
        // update the contacts array with the updated data
        $scope.getAllData();
      })
      .catch(function(err) {
        console.log(err);
      });
  }
});
