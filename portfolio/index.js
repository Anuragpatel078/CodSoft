 var tablinks = document.getElementsByclassName("tab-links");
  var tabcontents= document.getElementsByClassName("tab-contents");
  function opentab(tabname){
   for(tablink of tablinks){
    tablink.classlist.remove("active-link");
   }
   for(tabcontent of tabcontents){
    tabcontent.classlist.remove("active-tab");
   }
   event.currenttarget.classlist.add("active-link");
   document.getelemnetbyid(tabname).classlist.add("active-tab");
  }