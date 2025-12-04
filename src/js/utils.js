// ===========================
// UTILIDADES
// ===========================

/**
 * Validar email
 */
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Formatar telefone
 */
function formatPhone(phone) {
    return phone.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
}

/**
 * Remover espaços em branco
 */
function trimSpaces(text) {
    return text.trim();
}

/**
 * Verificar se objeto está vazio
 */
function isEmpty(obj) {
    return Object.keys(obj).length === 0;
}

/**
 * Delay/Sleep
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Deep clone de objeto
 */
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

/**
 * Merge de objetos
 */
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}

/**
 * Capitalizar primeira letra
 */
function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Remover duplicatas de array
 */
function removeDuplicates(arr) {
    return [...new Set(arr)];
}

/**
 * Ordenar array de objetos
 */
function sortByProperty(arr, property) {
    return arr.sort((a, b) => {
        if (a[property] < b[property]) return -1;
        if (a[property] > b[property]) return 1;
        return 0;
    });
}
