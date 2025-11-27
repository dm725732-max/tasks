//================================== data user================================//
let score = 78;
let attendance = 82;
let cheatingFlag = false;
//================================== Logical Operators=======================//
if(cheatingFlag== true){
console.log("مستبعد بسبب الغش")
}
else if(attendance<60){
    console.log("راسب بسبب انخفاض الحضور")
}
else{
//=================================== grades==================================//
var grade="";
if(score>=90 && score<=100 ){
    grade = "A"
}
else if(score>=80 && score<=89 ){
    grade = "B"
}
else if(score>=70 && score<=79 ){
    grade = "C"
}
else if(score>=60 && score<=69 ){
    grade = "D"
}
else{
grade: "F"
}
console.log(`الدرجة:${grade}`);
//========================================= condition==========================//
if(score>=70 && attendance>=90){
    console.log("مؤهل للتمييز الأكاديمي")
}
}



//========================================= Bonus (switch && if)==============================//
//========================================= data========================================//
 let userType ="Premium";
 let purchaseAmount =1200;
 let hasCoupon = true;
 let discount = 5 ;
 //========================================== userType=====================================//
 switch(userType){
    case "Guest" :
        discount= 0;
        break;
            case "Regular" :
             if(purchaseAmount<=500){
                discount = 5 ;
             }
             else{
                discount =0;
             }
                break;
case "Premium":
    if(purchaseAmount<=500){
        discount =10;
    }
    else if(purchaseAmount<=1000){
        discount =15;
    }
    else{
        discount = 20;
    }
    break;
    default:
        console.log("البيانات غير صحيحه");
 }
 //=====================================  hasCoupon====================================//
 if(hasCoupon){
    discount +=5;
 }
 else{
    discount +=0;
 }
 //===================================== FinalPrice=================================//
  var finalPrice= purchaseAmount - (purchaseAmount* discount/100);
  //==================================== results====================================//
  document.write(`
 <div class="results">
          <h2>Final Price</h2>
            <p>User Type: ${userType}</p>
           <p>Purchase Amount : ${purchaseAmount}</p>
           <p>Discount: ${discount}%</p>
           <p>Final Price: ${finalPrice}</p>
        </div>
    `);

