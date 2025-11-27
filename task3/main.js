//================================== data user================================//
let user ={
 age : 24,
 hasSecurityPass: true,
 isBlacklisted : false,
 clearanceLevel : 3,
}
//================================== data taken from user====================//
let age = Number(prompt("أدخل عمرك :"));
let hasSecurityPass = confirm("هل لديك بطاقه صريحه؟ (من فضلك اضغط ok لو الإجابة نعم)");
let isBlacklisted = confirm("هل أنت في القائمه السوداء (من فضلك اضغط ok لو الإجابة نعم)");
let clearanceLevel = Number(prompt("أدخل مستوى التصريح (1-5):"));
// ================================ Logical Operators ========================//
let result =" ";
if (user.isBlacklisted == true){
result ="تم رفض الدخول: المستخدم محظور"
}
else if(user.age<18 ||user.hasSecurityPass== false){
   result ="تم رفض الدخول: الشروط الأساسية غير مكتملة"
}
else if(user.age>18 && user.isBlacklisted==false && user.hasSecurityPass==true && user.clearanceLevel>=4){
    result ="تم السماح بالدخول: صلاحية كاملة"
}
else if(user.clearanceLevel>=2 && user.clearanceLevel<=3){
result ="تم السماح بالدخول: صلاحية محدودة"
}
else if (user.clearanceLevel == 1){
    result = "تم السماح بالدخول: صلاحية زائر فقط"
}
else{
    result ="من فضلك أدخل البيانات الصحيحه"
}
document.write(`
    <div class="result">
   <h2/>نتيجة الفحص<h2>
<p>${result}</p>
</div> `);

