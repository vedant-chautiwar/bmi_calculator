        let lbs = document.getElementById('lbs')
        let inc = document.getElementById('inc')
        let calc = document.getElementById('calc')
        let res = document.getElementById('res')
        let result = document.querySelector('.result')

        calc.addEventListener('click',() =>{
            let ht  = Number(document.getElementById('ht').value)
            let wt  = Number(document.getElementById('wt').value)
            if(lbs.checked){
                wt = wt*0.45359237
            }
            if(inc.checked){
                ht = ht*2.54
            }
            let bmi = (wt/((ht/100)**2)).toFixed(2);
            if(bmi<18.5){
                result.style.color = "orange"
            }
            else if(bmi>=18.5 && bmi<24.9){
                result.style.color = "green"
            }
            else{
                result.style.color = "red"
            }
            result.innerHTML = bmi
        })

        res.addEventListener('click',() => {
           document.getElementById('ht').value = ""
           document.getElementById('wt').value = ""
           document.querySelector('.result').innerHTML = ""
        })