<?php
include "db.php";
$dno=$_POST['dno'];
$name=$_POST['name'];
$check="SELECT * FROM student WHERE dno='$dno'";
$result=mysqli_query($con,$check);
if(mysqli_num_rows($result)>0)
{
    echo "<script>alert('DNO alraedy exists!');
   </script>";
   header("Location: index.html");
}
else{
    if(substr($dno,0,6)=="24ucs5" and $name!="")
{
$sql="INSERT INTO student (dno,name) VALUES ('$dno','$name')";
}
elseif(substr($dno,0,6)=="24UCS5" and $name!="")
{
    $sql="INSERT INTO student (dno,name) VALUES ('$dno','$name')";
}
else{
    echo "<script>alert('Invalid inputs:Please enter valid details')</script>";
    header("Location: index.html");
}
}
$r=mysqli_query($con,$sql);
header("Location: index.html");
exit();
?>