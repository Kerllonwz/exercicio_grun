// ===========================
// MANIPULAÇÃO DO DOM
// ===========================

/**
 * Obter elemento por ID
 */
function getElementById(id) {
    return document.getElementById(id);
}

/**
 * Obter elemento por classe
 */
function getElementByClass(className) {
    return document.querySelector('.' + className);
}

/**
 * Obter todos elementos por classe
 */
function getElementsByClass(className) {
    return document.querySelectorAll('.' + className);
}

/**
 * Adicionar classe a elemento
 */
function addClass(element, className) {
    if (element) {
        element.classList.add(className);
    }
}

/**
 * Remover classe de elemento
 */
function removeClass(element, className) {
    if (element) {
        element.classList.remove(className);
    }
}

/**
 * Alternar classe de elemento
 */
function toggleClass(element, className) {
    if (element) {
        element.classList.toggle(className);
    }
}

/**
 * Adicionar evento
 */
function addEventListener(element, event, callback) {
    if (element) {
        element.addEventListener(event, callback);
    }
}

/**
 * Remover evento
 */
function removeEventListener(element, event, callback) {
    if (element) {
        element.removeEventListener(event, callback);
    }
}

/**
 * Mudar conteúdo de elemento
 */
function setContent(element, content) {
    if (element) {
        element.textContent = content;
    }
}

/**
 * Obter conteúdo de elemento
 */
function getContent(element) {
    return element ? element.textContent : '';
}

/**
 * Mostrar elemento
 */
function showElement(element) {
    if (element) {
        element.style.display = 'block';
    }
}

/**
 * Ocultar elemento
 */
function hideElement(element) {
    if (element) {
        element.style.display = 'none';
    }
}
