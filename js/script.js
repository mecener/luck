const $ = (selector) => document.querySelector(selector);
const $A = (selector) => document.querySelectorAll(selector);

let currentProductQuantity = 75;

fetch("https://raw.githubusercontent.com/mecener/luck/refs/heads/master/db.json")
	.then((response) => response.json())
	.then((response) => {
		const data = response;

		const products = data.materials;

		const productList = $(".product-list");

		for (const product of data.products) {
			const item = document.createElement("div");
			const itemName = document.createElement("div");
			item.classList.add("product");
			itemName.classList.add("product__name");
			itemName.textContent = product.name;
			item.appendChild(itemName);
			productList.appendChild(item);
			item.addEventListener("click", () => {
				$(".modal-tech-card").classList.remove("modal--hidden");
				const components = product.components.sort((a, b) => b.count - a.count);
				$(".modal-tech-card__name").textContent = product.name;

				const table = $(".modal-tech-card table");
				table.innerHTML = `<tbody><tr>
									<th>Сырьё</th>
									<th>Количество</th>
								</tr>
							</tbody>`;

				for (const component of components) {
					const row = document.createElement("tr");
					const raw = document.createElement("td");
					const qty = document.createElement("td");

					qty.classList.add("qty");
					qty.setAttribute("data-qty", component.count);

					raw.textContent = products.filter((item) => item.id === component.id)[0].name;
					qty.textContent = (component.count * currentProductQuantity).toFixed(3) + " кг";

					row.appendChild(raw);
					row.appendChild(qty);

					table.appendChild(row);
				}
			});
		}
	});

$(".modal").addEventListener("click", (event) => {
	if (!event.target.closest(".modal__content")) {
		$(".modal").classList.add("modal--hidden");
	}
});

$A(".modal-tech-card-quantity-variant").forEach((item) => {
	item.addEventListener("click", () => {
		$A(".modal-tech-card-quantity-variant").forEach((item) => {
			item.classList.remove("_active");
		});
		item.classList.add("_active");
		currentProductQuantity = +item.textContent;
		$(".modal-tech-card-quantity__input input").value = item.textContent;
		$A(".qty").forEach((item) => {
			const q = item.getAttribute("data-qty");
			const pC = currentProductQuantity;
			item.textContent = (pC * q).toFixed(3) + " кг";
		});
	});
});

$(".modal-tech-card-quantity__input input").addEventListener("input", (event) => {
	const value = +event.target.value;
	$A(".qty").forEach((item) => {
		const q = item.getAttribute("data-qty");
		item.textContent = (q * value).toFixed(3) + " кг";
	});
});
