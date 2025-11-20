function clockfunction(){
    var date=new Date();
    // var hh=date.gethHours();
    var hh=0;
    var mm=date.getMinutes();
    var ss=date.getSeconds();
    var dd=date.getDate();
    var mo=date.getMonth();
    var yy=date.getFullYear();
    var day=date.getDay();
    var am_pm="Am";
    if(hh>=12){
        am_pm="Pm";
        if(hh>12){
            hh-=12;
        }
    }
    if(hh==0){
        hh=12;
    }
    var arr=["jan","feb","mar","apr","may","june","jul","aug","sep","oct","nov","dec"];
    mo=arr[mo];
    var daysarr=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    day=daysarr[day];
    if(ss<=9){
        ss="0"+ss;
    }
    if(hh<=9){
        hh="0"+hh;
    }
    if(mm<=9){
        mm="0"+mm;
    }
    if(dd<=9){
        dd="0"+dd;
    }
    document.getElementById("time").innerHTML=`${hh}:${mm}:${ss}${am_pm}`
    document.getElementById("date").innerHTML=`${dd}:${mo}:${yy}`
    document.getElementById("day").innerHTML=day;
    document.getElementById("sec").innerHTML=ss;
}
setInterval(clockfunction,1000)


