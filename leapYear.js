
let year=2028;
year=Number(year)
if (year%4==0 ){
    if (year%100==0){
        if (year%400==0){
            console.log("is leap year")
        }
        else{
            console.log("is not leap year")
        }}
    else{
        console.log("is leap year")
    }}
else {
    console.log("is not leap year")
}
