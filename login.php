<?php

session_start();

$conn = mysqli_connect("localhost","root","","ecommerce_db");

$login = $_POST['login'];
$password = $_POST['password'];

$sql = "SELECT * FROM account WHERE login='$login' AND password='$password'";

$result = mysqli_query($conn,$sql);

if(mysqli_num_rows($result) > 0){

    $_SESSION['user'] = $login;

    header("Location: main.html");
}
else{
    echo "Wrong Login";
}

?>