<?php
include "db.php";
$dno=$_POST['dno'];
$sgpa=$_POST['sgpa'];
$cgpa=$_POST['cgpa'];
$check="SELECT * FROM cgpa WHERE dno='$dno'";
$result=mysqli_query($con,$check);
if(mysqli_num_rows($result)>0)
{
    echo "<script>alert('DNO already exists!');</script>";
    header("Location: cgpasgpa.html");
}
else{
if(substr($dno,0,6)=="24ucs5")
    {
        $sql="INSERT INTO cgpa (dno,sgpa,cgpa) VALUES ('$dno','$sgpa','$cgpa')";
    }
 elseif(substr($dno,0,6)=="24UCS5")
 {
     $sql="INSERT INTO cgpa (dno,sgpa,cgpa) VALUES ('$dno','$sgpa','$cgpa')";
 }
else
    {
        echo "<script>alert('Invalid inputs:Please enter correct details');</script>";
        header("Location: cgpasgpa.html");
    }
}
$r=mysqli_query($con,$sql);
header("Location: cgpasgpa.html");
exit();
?>