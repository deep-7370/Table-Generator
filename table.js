function create_table(){
    let num = Number(document.getElementById("num").value);
    

    let output = "";

    for (let i = 1; i <= 10; i++) {
        output += num + "*" + i + "=" + (num * i) + "\n";
    }

    document.getElementById("tab").value = output;
}

