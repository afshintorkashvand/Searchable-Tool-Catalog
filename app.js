
import { dataList } from "./data.js";
import { renderData } from "./render.js";

const input = document.querySelector("#input")
const toolList = document.querySelector("#list")
const status = document.querySelector("#status")

function updateView() {
    const searchText = input.value.trim()
    const filtelData = dataList.filter(function (item) {
        return item.title.includes(searchText)
    })
    renderData(filtelData, toolList, status)
}

updateView()
// input.addEventListener("input", updateView)

function debounce(callback, delay) {
let timer;
return function () {
    clearTimeout(timer);

    timer = setTimeout(function () {
        callback();
    }, delay);
};
}

const debounceSearch = debounce(updateView, 1500);

input.addEventListener("input", debounceSearch);