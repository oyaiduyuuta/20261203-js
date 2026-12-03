const currentHour = new Date().getHours();
const target = document.querySelector('.bg-time');
const message = document.getElementById('time-message');

if (currentHour >= 5 && currentHour < 15) {

  target.classList.add("lunch");
  message.textContent = "【10:00〜15:00】お得なランチタイム実施中！";

} else {
  target.classList.add("night");
  message.textContent = "【夜のサイゼリヤ】ディナー＆グランドメニューのおすすめ";
}