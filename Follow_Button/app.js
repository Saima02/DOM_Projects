var sstatus = document.querySelector("h5");
var addfriend = document.querySelector("#follow");
var flag = 0;

addfriend.addEventListener("click", function () {
  if (flag === 0) {
    sstatus.innerHTML = "Friends";
    sstatus.style.color = "green";
    addfriend.innerHTML = "Unfollow";
    addfriend.classList.add("following");
    flag = 1;
  } else {
    sstatus.innerHTML = "Stranger";
    sstatus.style.color = "red";
    addfriend.innerHTML = "Follow";
    addfriend.classList.remove("following");
    flag = 0;
  }
});
