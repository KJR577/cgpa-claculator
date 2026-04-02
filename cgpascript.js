function kjr()
{
  var a=document.getElementById("cia1").value
  var b=document.getElementById("sem1").value
  var c1 =document.getElementById("total1")
  var a1=Number(a)+Number(b)
  var s1=Math.ceil(a1/2)
  c1.textContent=s1
  var a=document.getElementById("cia2").value
  var b=document.getElementById("sem2").value
  var c2=document.getElementById("total2")
  var a2=Number(a)+Number(b)
  var s2=Math.ceil(a2/2)
  c2.textContent=s2
  var a=document.getElementById("cia3").value
  var b=document.getElementById("sem3").value
  var c3=document.getElementById("total3")
  var a3=Number(a)+Number(b)
  var s3=Math.ceil(a3/2)
  c3.textContent=s3
  var a=document.getElementById("cia4").value
  var b=document.getElementById("sem4").value
  var c4=document.getElementById("total4")
  var a4=Number(a)+Number(b)
  var s4=Math.ceil(a4/2)
  c4.textContent=s4
  var a=document.getElementById("cia5").value
  var b=document.getElementById("sem5").value
  var c5=document.getElementById("total5")
  var a5=Number(a)+Number(b)
  var s5=Math.ceil(a5/2)
  c5.textContent=s5
  var a=document.getElementById("cia6").value
  var b=document.getElementById("sem6").value
  var c6=document.getElementById("total6")
  var a6=Number(a)+Number(b)
  var s6=Math.ceil(a6/2)
  c6.textContent=s6
  var a=document.getElementById("cia8").value
  var b=document.getElementById("sem8").value
  var c8=document.getElementById("total8")
  var a8=Number(a)+Number(b)
  var s8=Math.ceil(a8/2)
  c8.textContent=s8
  if(s1>=90)
	{
		var g=document.getElementById("g1")
		g.textContent="O"
		var cr=document.getElementById("cr1")
		var cr1=10
		cr.textContent=cr1
	} 
	else if(s1>=80 && s1<90)
	{
		var g=document.getElementById("g1")
		g.textContent="A+"
		var cr=document.getElementById("cr1")
		var cr1=9
		cr.textContent=cr1
	} 
	else if(s1>=70 && s1<80)
	{
		var g=document.getElementById("g1")
		g.textContent="B+"
		var cr=document.getElementById("cr1")
		var cr1=8
		cr.textContent=cr1
	} 
	else if(s1>=60 && s1<70)
	{
		var g=document.getElementById("g1")
		g.textContent="B"
		var cr=document.getElementById("cr1")
		var cr1=7
		cr.textContent=cr1
	} 
	else if(s1>=50 && s1<60)
	{
		var g=document.getElementById("g1")
		g.textContent="C+"
		var cr=document.getElementById("cr1")
		var cr1=6
		cr.textContent=cr1
	} 
	else if(s1>=40 && s1<50)
	{
		var g=document.getElementById("g1")
		g.textContent="C"
		var cr=document.getElementById("cr1")
		var cr1=5
		cr.textContent=cr1
	} 
	else
	{
		var g=document.getElementById("g1")
		g.textContent="RA"
		var cr=document.getElementById("cr1")
		var cr1=0
		cr.textContent=cr1
	}
	if(s2>=90)
	{
		var g=document.getElementById("g2")
		g.textContent="O"
		var cr=document.getElementById("cr2")
		var cr2=10
		cr.textContent=cr2
	} 
	else if(s2>=80 && s2<90)
	{
		var g=document.getElementById("g2")
		g.textContent="A+"
		var cr=document.getElementById("cr2")
		var cr2=9
		cr.textContent=cr2
	} 
	else if(s2>=70 && s2<80)
	{
		var g=document.getElementById("g2")
		g.textContent="B+"
		var cr=document.getElementById("cr2")
		var cr2=8
		cr.textContent=cr2
	} 
	else if(s2>=60 && s2<70)
	{
		var g=document.getElementById("g2")
		g.textContent="B"
		var cr=document.getElementById("cr2")
		var cr2=7
		cr.textContent=cr2
	} 
	else if(s2>=50 && s2<60)
	{
		var g=document.getElementById("g2")
		g.textContent="C+"
		var cr=document.getElementById("cr2")
		var cr2=6
		cr.textContent=cr2
	} 
	else if(s2>=40 && s2<50)
	{
		var g=document.getElementById("g2")
		g.textContent="C"
		var cr=document.getElementById("cr2")
		var cr2=5
		cr.textContent=cr2
	} 
	else
	{
		var g=document.getElementById("g2")
		g.textContent="RA"
		var cr=document.getElementById("cr2")
		var cr2=0
		cr.textContent=cr2
	}
	if(s3>=90)
	{
		var g=document.getElementById("g3")
		g.textContent="O"
		var cr=document.getElementById("cr3")
		var cr3=10
		cr.textContent=cr3
	} 
	else if(s3>=80 && s3<90)
	{
		var g=document.getElementById("g3")
		g.textContent="A+"
		var cr=document.getElementById("cr3")
		var cr3=9
		cr.textContent=cr3
	} 
	else if(s3>=70 && s3<80)
	{
		var g=document.getElementById("g3")
		g.textContent="B+"
		var cr=document.getElementById("cr3")
		var cr3=8
		cr.textContent=cr3
	} 
	else if(s3>=60 && s3<70)
	{
		var g=document.getElementById("g3")
		g.textContent="B"
		var cr=document.getElementById("cr3")
		var cr3=7
		cr.textContent=cr3
	} 
	else if(s3>=50 && s3<60)
	{
		var g=document.getElementById("g3")
		g.textContent="C+"
		var cr=document.getElementById("cr3")
		var cr3=6
		cr.textContent=cr3
	} 
	else if(s3>=40 && s3<50)
	{
		var g=document.getElementById("g3")
		g.textContent="C"
		var cr=document.getElementById("cr3")
		var cr3=5
		cr.textContent=cr3
	} 
	else
	{
		var g=document.getElementById("g3")
		g.textContent="RA"
		var cr=document.getElementById("cr3")
		var cr3=0
		cr.textContent=cr3
	}
	if(s4>=90)
	{
		var g=document.getElementById("g4")
		g.textContent="O"
		var cr=document.getElementById("cr4")
		var cr4=10
		cr.textContent=cr4
	} 
	else if(s4>=80 && s4<90)
	{
		var g=document.getElementById("g4")
		g.textContent="A+"
		var cr=document.getElementById("cr4")
		var cr4=9
		cr.textContent=cr4
	} 
	else if(s4>=70 && s4<80)
	{
		var g=document.getElementById("g4")
		g.textContent="B+"
		var cr=document.getElementById("cr4")
		var cr4=8
		cr.textContent=cr4
	} 
	else if(s4>=60 && s4<70)
	{
		var g=document.getElementById("g4")
		g.textContent="B"
		var cr=document.getElementById("cr4")
		var cr4=7
		cr.textContent=cr4
	} 
	else if(s4>=50 && s4<60)
	{
		var g=document.getElementById("g4")
		g.textContent="C+"
		var cr=document.getElementById("cr4")
		var cr4=6
		cr.textContent=cr4
	} 
	else if(s4>=40 && s4<50)
	{
		var g=document.getElementById("g4")
		g.textContent="C"
		var cr=document.getElementById("cr4")
		var cr4=5
		cr.textContent=cr4
	} 
	else
	{
		var g=document.getElementById("g4")
		g.textContent="RA"
		var cr=document.getElementById("cr4")
		var cr4=0
		cr.textContent=cr4
	}
	if(s5>=90)
	{
		var g=document.getElementById("g5")
		g.textContent="O"
		var cr=document.getElementById("cr5")
		var cr5=10
		cr.textContent=cr5
	} 
	else if(s5>=80 && s5<90)
	{
		var g=document.getElementById("g5")
		g.textContent="A+"
		var cr=document.getElementById("cr5")
		var cr5=9
		cr.textContent=cr5
	} 
	else if(s5>=70 && s5<80)
	{
		var g=document.getElementById("g5")
		g.textContent="B+"
		var cr=document.getElementById("cr5")
		var cr5=8
		cr.textContent=cr5
	} 
	else if(s5>=60 && s5<70)
	{
		var g=document.getElementById("g5")
		g.textContent="B"
		var cr=document.getElementById("cr5")
		var cr5=7
		cr.textContent=cr5
	} 
	else if(s5>=50 && s5<60)
	{
		var g=document.getElementById("g5")
		g.textContent="C+"
		var cr=document.getElementById("cr5")
		var cr5=6
		cr.textContent=cr5
	} 
	else if(s5>=40 && s5<50)
	{
		var g=document.getElementById("g5")
		g.textContent="C"
		var cr=document.getElementById("cr5")
		var cr5=5
		cr.textContent=cr5
	} 
	else
	{
		var g=document.getElementById("g5")
		g.textContent="RA"
		var cr=document.getElementById("cr5")
		var cr5=0
		cr.textContent=cr5
	}
	if(s6>=90)
	{
		var g=document.getElementById("g6")
		g.textContent="O"
		var cr=document.getElementById("cr6")
		var cr6=10
		cr.textContent=cr6
	} 
	else if(s6>=80 && s6<90)
	{
		var g=document.getElementById("g6")
		g.textContent="A+"
		var cr=document.getElementById("cr6")
		var cr6=9
		cr.textContent=cr6
	} 
	else if(s6>=70 && s6<80)
	{
		var g=document.getElementById("g6")
		g.textContent="B+"
		var cr=document.getElementById("cr6")
		var cr6=8
		cr.textContent=cr6
	} 
	else if(s6>=60 && s6<70)
	{
		var g=document.getElementById("g6")
		g.textContent="B"
		var cr=document.getElementById("cr6")
		var cr6=7
		cr.textContent=cr6
	} 
	else if(s6>=50 && s6<60)
	{
		var g=document.getElementById("g6")
		g.textContent="C+"
		var cr=document.getElementById("cr6")
		var cr6=6
		cr.textContent=cr6
	} 
	else if(s6>=40 && s6<50)
	{
		var g=document.getElementById("g6")
		g.textContent="C"
		var cr=document.getElementById("cr6")
		var cr6=5
		cr.textContent=cr6
	} 
	else
	{
		var g=document.getElementById("g6")
		g.textContent="RA"
		var cr=document.getElementById("cr6")
		var cr6=0
		cr.textContent=cr6
	}
	if(s8>=90)
	{
		var g=document.getElementById("g8")
		g.textContent="O"
		var cr=document.getElementById("cr8")
		var cr8=10
		cr.textContent=cr8
	} 
	else if(s8>=80 && s8<90)
	{
		var g=document.getElementById("g8")
		g.textContent="A+"
		var cr=document.getElementById("cr8")
		var cr8=9
		cr.textContent=cr8
	} 
	else if(s8>=70 && s8<80)
	{
		var g=document.getElementById("g8")
		g.textContent="B+"
		var cr=document.getElementById("cr8")
		var cr8=8
		cr.textContent=cr8
	} 
	else if(s8>=60 && s8<70)
	{
		var g=document.getElementById("g8")
		g.textContent="B"
		var cr=document.getElementById("cr8")
		var cr8=7
		cr.textContent=cr8
	} 
	else if(s8>=50 && s8<60)
	{
		var g=document.getElementById("g8")
		g.textContent="C+"
		var cr=document.getElementById("cr8")
		var cr8=6
		cr.textContent=cr8
	} 
	else if(s8>=40 && s8<50)
	{
		var g=document.getElementById("g8")
		g.textContent="C"
		var cr=document.getElementById("cr8")
		var cr8=5
		cr.textContent=cr8
	} 
	else
	{
		var g=document.getElementById("g8")
		g.textContent="RA"
		var cr=document.getElementById("cr8")
		var cr8=0
		cr.textContent=cr8
	}
	document.getElementById("cre1").textContent=3
	document.getElementById("cre2").textContent=3
	document.getElementById("cre3").textContent=4
	document.getElementById("cre4").textContent=4
	document.getElementById("cre5").textContent=2
	document.getElementById("cre6").textContent=3
	document.getElementById("cre8").textContent=1
	var srgp1=cr1*3
	var srgp2=cr2*3
	var srgp3=cr3*4
	var srgp4=cr4*4
	var srgp5=cr5*2
	var srgp6=cr6*3
	var srgp8=cr8*1
	var totsrgp=srgp1+srgp2+srgp3+srgp4+srgp5+srgp6+srgp8
	var totsre=3+3+4+4+2+3+1
	var tot=totsrgp/totsre
	var fsgpa=tot.toPrecision(2)
	document.getElementById("sgpa").value=fsgpa
    document.getElementById("result1").textContent="YOUR SGPA IS "+fsgpa
	var dno=document.getElementById("dno").value
    alert("YOUR SGPA IS "+ " " + fsgpa)
	}
function cgpaf()
{
	var cgpa1=Number(document.getElementById("sgpa1").value)
	var cgpa2=Number(document.getElementById("sgpa2").value)
	var cgpa3=Number(document.getElementById("sgpa3").value)
	var credit1=Number(document.getElementById("credit1").value)
  var credit2=	Number(document.getElementById("credit2").value)
  var credit3=	Number(document.getElementById("credit3").value)
  var result2=document.getElementById("result2")
  var cg1=Math.floor(Number(cgpa1)*Number(credit1))
  var cg2=Math.floor(Number(cgpa2)*Number(credit2))
  var cg3=Math.floor(Number(cgpa3)*Number(credit3))
  var totcg=cg1+cg2+cg3
  var totcr=Number(credit1)+Number(credit2)+Number(credit3)
  var fcgpa=totcg/totcr
  var totcgpa=fcgpa.toPrecision(2)
  document.getElementById("cgpa").value=totcgpa
  result2.textContent= "YOUR CGPA IS "+totcgpa
  alert("YOUR CGPA IS " +" " + totcgpa)
}

 