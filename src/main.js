import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";


import { getImagesByQuery } from './js/pixabay-api.js';
import { createGallery, clearGallery, showLoader, hideLoader, showLoadMoreButton, hideLoadMoreButton} from './js/render-functions.js';


const form = document.querySelector('.form');
const inputQuery = document.querySelector('.search-input');
const loadMoreBtn = document.querySelector('.load-more-btn');

let currentQuery = '';
let currentPage = 1;
const PER_PAGE = 15;



form.addEventListener('submit', onFormSubmit);
loadMoreBtn.addEventListener('click', onLoadMore);

async function onFormSubmit(event) {
    event.preventDefault();

    const query = inputQuery.value.trim();

    if (query === '') {
    iziToast.error({

        title: 'Error',

        message: 'Please enter what you want to search',
    });
    return;
    }

    currentQuery = query;
    currentPage = 1;

    clearGallery();
    hideLoadMoreButton();

    await fetchImages();
}


async function onLoadMore() {
    currentPage += 1;
    await fetchImages(); 
}


async function fetchImages() {
    showLoader();

    try {
        const data = await getImagesByQuery(currentQuery, currentPage);
        const { hits, totalHits } = data;

    if (hits.length === 0 && currentPage === 1) {
        hideLoader();
        iziToast.error({
        title: 'Error',
        message: `Sorry, there are no images matching your search "${currentQuery}". Please try again!`,

        });

        return;
    }

    createGallery(hits);
    hideLoader();
        
    if (currentPage > 1) {
        const firstCard = document.querySelector('.gallery .gallery-item');
        if (firstCard) {
            const { height: cardHeight } = firstCard.getBoundingClientRect();
            window.scrollBy({
                top: cardHeight * 2,
                behavior: 'smooth',
            });
        }
    }

    const totalPages = Math.ceil(totalHits / PER_PAGE);

    if (currentPage < totalPages) {
        showLoadMoreButton();
    } else {
        hideLoadMoreButton();
        if (currentPage > 1) {
        iziToast.info({
            title: 'Info',
            message: "We're sorry, but you've reached the end of search results.",
        });
        }
    }


    } catch (error) {
    hideLoader();
    hideLoadMoreButton();
    iziToast.error({
            title: 'Error',
            message: `An error occurred: ${error.message}`,
    });
    }
}

