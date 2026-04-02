        function sub()
        {
            var a=document.getElementById("dno").value
            var b=document.getElementById("name").value
            if(a.substring(0,6)=="24UCS5" && b!=" ")
        {
            window.open("cgpasgpa.html")
        }
        else{
            if(a.substring(0,6)=="24ucs5" && b!=" ")
        {
            window.open("cgpasgpa.html")
        }
        else
        {
            alert("Your reg.Number is must have substring(24ucs5) #EXAMPLE:24ucs554,24ucs561..etc && Your Name should not be Empty");
            window.open("index.html")
        }
        }
        }
        function add()
        {
            window.open("adindex.html");
        }