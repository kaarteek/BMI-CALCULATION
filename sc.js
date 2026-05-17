function calculateBMI() {
      const height = parseFloat(document.getElementById('height').value);
      const weight = parseFloat(document.getElementById('weight').value);
      const result = document.getElementById('result');
      const progress = document.getElementById('bmiProgress');
      const label = document.getElementById('bmiLabel');

      result.style.textAlign = 'center';
      progress.style.width = '0%';
      label.textContent = 'BMI Spectrum';

      if (height > 0 && weight > 0) {
            const bmi = +(weight / ((height / 100) ** 2)).toFixed(2);
            const score = Math.min(Math.max((bmi / 40) * 100, 0), 100);
            progress.style.width = `${score}%`;
            label.textContent = `BMI Spectrum — ${bmi}`;

            let category = '';
            let color = '';
            let animal = '';
            let tip = '';
            let background = '';

            if (bmi < 18.5) {
                  category = 'LIGHT & BREEZY';
                  color = '#f0c419';
                  animal = 'You feel like a gazelle 🦌 — fast, light, and ready to glow.';
                  tip = 'Try adding a couple of healthy smoothies or snacks to keep your energy strong.';
                  background = 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)';
            } else if (bmi <= 24.9) {
                  category = 'BALANCED VIBE';
                  color = '#34d399';
                  animal = 'You have the harmony of a calm panda 🐼 — balanced and peaceful.';
                  tip = 'Keep the good habits going: good sleep, hydration, and joyful movement.';
                  background = 'linear-gradient(135deg, #a8ff78 0%, #78ffd6 100%)';
            } else if (bmi <= 29.9) {
                  category = 'POWERFUL PUSH';
                  color = '#fb7185';
                  animal = 'You carry the strength of a tiger 🐯 — powerful and full of potential.';
                  tip = 'A gentle stretch routine and mindful meals can help you feel even stronger.';
                  background = 'linear-gradient(135deg, #f89996 0%, #f97316 100%)';
            } else {
                  category = 'MIGHTY MOVE';
                  color = '#f43f5e';
                  animal = 'You are a mighty bear 🐻 — grounded, resilient, and ready for change.';
                  tip = 'Small daily steps toward activity and balanced food choices make a big difference.';
                  background = 'linear-gradient(135deg, #fb7185 0%, #f43f5e 100%)';
            }

            result.innerHTML = `Your BMI is <strong>${bmi}</strong><br><span class="category" style="background:${color};">${category}</span><br>${animal}<br><em>${tip}</em>`;
            document.body.style.background = background;
      } else {
            result.innerHTML = '<strong>Please enter valid height and weight</strong>';
            document.body.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)';
      }
}

function resetForm() {
      document.getElementById('bmiForm').reset();
      document.getElementById('result').innerHTML = 'Enter your height and weight to discover your BMI and a playful wellness tip.';
      document.getElementById('bmiProgress').style.width = '0%';
      document.getElementById('bmiLabel').textContent = 'BMI Spectrum';
      document.body.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)';
} 