
//https://teachablemachine.withgoogle.com/models/IGkxqlscX/

function startClasification(){
    navigator.mediaDevices.getUserMedia({audio: true});
    classifier = ml5.soundClassifier("https://teachablemachine.withgoogle.com/models/IGkxqlscX/model.json", modelReady)
}
function modelReady(){
    classifier.classify(gotResults)
}
function gotResults(error,results){
    if (error) {
        console.error(error);
    } else {
    console.log(results[0].label)
    console.log(results[0].confidence)
        
        console.log(results)            
        random_number_r = Math.floor(Math.random()* 255)+ 1;
        random_number_g = Math.floor(Math.random()* 255)+ 1;
        random_number_b = Math.floor(Math.random()* 255)+ 1;

        document.getElementById('result_label').innerHTML = 'escucho:   '+results[0].label
        document.getElementById('result_confidence').innerHTML = 'Presicion:   '+(results[0].confidence*100).toFixed(2)+"%"

        document.getElementById('result_label').style.color = "rgb("+random_number_r+","+random_number_g+","+random_number_b+")";
        document.getElementById('result_confidence').style.color = "rgb("+random_number_r+","+random_number_g+","+random_number_b+")";

        img = document.getElementById('alien_1')
        img1 = document.getElementById('alien_2')
        img2 = document.getElementById('alien_3')
        img3 = document.getElementById('alien_4')

        if(results[0].label == "Ventilador") {
            img.src = 'aliens-01.gif'
            img1.src = 'aliens-02.png'
            img2.src = 'aliens-03.png'
            img3.src = 'aliens-04.png'
        }
        else if(results[0].label == "aplausos") {   
            img1.src = 'aliens-02.gif'
            img.src = 'aliens-01.png'
            img2.src = 'aliens-03.png'
            img3.src = 'aliens-04.png'
        }
        else if(results[0].label == "carro") {
            img2.src = 'aliens-03.gif'
            img1.src = 'aliens-02.png'
            img.src = 'aliens-01.png'
            img3.src = 'aliens-04.png'
        }
        else {
            img.src = 'aliens-01.png'
            img1.src = 'aliens-02.png'
            img2.src = 'aliens-03.png'
            img3.src = 'aliens-04.gif'
        }
    }
}