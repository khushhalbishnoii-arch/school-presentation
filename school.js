let preS = document.getElementById("PRESENT")
let enTr = document.getElementById("message")
console.log("PRESENT")
let present = 0 
function incr() { 
        present += 1   
        preS.textContent = present
}
incr()
function save() {
       let entr = present + " - "
       enTr.textContent += entr  
       preS.textContent = 0 
       count = 0
}
save()