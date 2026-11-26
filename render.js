


export function renderData(rows = [], toolList, status) {
    toolList.replaceChildren()
    rows.forEach(function (item) {
        console.log();
        const li = document.createElement("li")
        const badge = document.createElement("span")
        const title = document.createElement("span")

        title.textContent = item.title
        li.dataset.id = item.id
        li.classList.add("tool")
        li.classList.add("parrentLi")
        badge.textContent = item.available ? "موجود" : "ناموجود"
        item.available ? badge.classList.add("tagGreen") : badge.classList.add("tagRed")
        li.append(title, badge)
        toolList.append(li)
    })
    status.textContent = rows.length ? `${rows.length} نتیجه` : "ابزاری پیدا نشد"
}