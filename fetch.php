<?php
include "db.php";
$sql = "SELECT cgpa.id,cgpa.dno,student.name,cgpa.sgpa,cgpa.cgpa FROM cgpa INNER JOIN student ON UPPER(cgpa.dno)=UPPER(student.dno);";
$result = mysqli_query($con,$sql);
$data = [];
if ($result && mysqli_num_rows($result) > 0) {
    while($row = mysqli_fetch_assoc($result)) {
        $data[] = $row;
    }
}
echo json_encode($data);
?>