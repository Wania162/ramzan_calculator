    let timer;

    function startCountdown() {
      if (timer) clearInterval(timer);

      const start = new Date(document.getElementById("startDate").value);
      const end = new Date(document.getElementById("endDate").value);

      if (!start || !end || isNaN(start) || isNaN(end)) {
        alert("براہ کرم صحیح Start اور End تاریخ ڈالیں۔");
        return;
      }

      timer = setInterval(() => {
        const now = new Date();

        let target;
        if (now < start) {
          target = start; // ابھی رمضان شروع ہونا باقی ہے
        } else if (now >= start && now <= end) {
          target = end;   // رمضان جاری ہے → ختم تک countdown
        } else {
          document.getElementById("months").textContent = "0";
          document.getElementById("days").textContent = "0";
          document.getElementById("hours").textContent = "0";
          document.getElementById("minutes").textContent = "0";
          document.getElementById("seconds").textContent = "0";
          clearInterval(timer);
          return;
        }

        const diff = target - now;

        const totalSeconds = Math.floor(diff / 1000);
        const months = Math.floor(totalSeconds / (30*24*60*60)); 
        const days = Math.floor((totalSeconds % (30*24*60*60)) / (24*60*60));
        const hours = Math.floor((totalSeconds % (24*60*60)) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        document.getElementById("months").textContent = months;
        document.getElementById("days").textContent = days;
        document.getElementById("hours").textContent = hours;
        document.getElementById("minutes").textContent = minutes;
        document.getElementById("seconds").textContent = seconds;
      }, 1000);
    }
