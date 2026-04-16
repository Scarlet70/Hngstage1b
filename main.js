const epochTime = document.querySelector('[data-testid="test-user-time"]');

const updateTime = () => {
	epochTime.textContent = Date.now();
};

updateTime();
setInterval(updateTime, 1000);
