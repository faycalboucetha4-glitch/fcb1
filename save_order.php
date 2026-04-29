<?php

$conn = mysqli_connect("localhost","root","","ecommerce_db");

$customer_id = $_POST['customer_id'];
$product_id = $_POST['product_id'];
$quantity = $_POST['quantity'];
$total_price = $_POST['total_price'];

$sql = "INSERT INTO orders(customer_id,product_id,quantity,order_date,total_price)
VALUES('$customer_id','$product_id','$quantity',NOW(),'$total_price')";

mysqli_query($conn,$sql);

echo "Order Saved Successfully";

?>