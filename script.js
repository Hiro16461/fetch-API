const submitBtn = document.querySelector('.js-go');
const inputField = document.querySelector('.js-userinput');
const container = document.querySelector('.container');
const img = document.createElement('img');

submitBtn.addEventListener('click', () => {
    const inputValue = inputField.value;
    getData(inputValue)
})

async function getData(params) {
	const url = `https://api.giphy.com/v1/gifs/translate?api_key=UbvHwgsejYG1WRTIiqHWyZHIFkbXQ2Mx&s=${params}`;

	try {
		const response = await fetch(url);
		if (!response.ok) {
			throw new Error(`response status: ${response.status}`);
		}

		const result = await response.json();
        console.log(result);

        img.src = result.data.images.original.url;
        container.appendChild(img)
	} catch (error) {
		console.error(error.message);
	}
}