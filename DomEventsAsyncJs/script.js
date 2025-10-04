// =============================================
// KALKULYATORUN ƏSAS FUNKSİYALARI
// =============================================

// Ekrana mətn əlavə etmək üçün funksiya
// Bu funksiya hər düyməyə basdıqda çağrılır
function appendToDisplay(value) {
    // display elementini ID-sinə görə seçirik
    const display = document.getElementById('result');
    
    // yeni dəyəri mövcud dəyərə əlavə edirik
    display.value += value;
}

// Ekranı tamamilə təmizləmək üçün funksiya
// C düyməsinə basdıqda işləyir
function clearDisplay() {
    // display elementini seçirik
    const display = document.getElementById('result');
    
    // dəyəri boş string edirik (təmizləyirik)
    display.value = '';
}

// Son simvolu silmək üçün funksiya
// ⌫ düyməsinə basdıqda işləyir
function deleteLast() {
    // display elementini seçirik
    const display = document.getElementById('result');
    
    // son simvolu silmək üçün slice() metodundan istifadə edirik
    // slice(0, -1) - birinci simvoldan sonuncudan əvvəlki simvola kimi kəsir
    display.value = display.value.slice(0, -1);
}

// Hesablama etmək üçün funksiya
// = düyməsinə basdıqda işləyir
function calculate() {
    // display elementini seçirik
    const display = document.getElementById('result');
    
    // Xəta yoxlama üçün try-catch blokundan istifadə edirik
    try {
        // JavaScript-in eval() funksiyası ilə riyazi ifadəni hesablayırıq
        // eval() funksiyası string kimi verilmiş riyazi ifadəni hesablayır
        // Məsələn: eval("2+2") nəticəsi 4 olacaq
        const result = eval(display.value);
        
        // Nəticəni ekranda göstəririk
        display.value = result;
    } catch (error) {
        // Əgər xəta baş verərsə (məsələn: səhv riyazi ifadə)
        // Ekranda 'Error' yazırıq
        display.value = 'Error';
    }
}

// =============================================
// ƏLAVƏ FUNKSİYALAR (İSTƏYƏ BAĞLI)
// =============================================

// Klaviaturadan istifadə etmək üçün funksiya
// Bu funksiya səhifə yüklənəndə işə düşür
window.onload = function() {
    // Klaviatura hadisələrini dinləyirik
    document.addEventListener('keydown', function(event) {
        // Basılan düymənin kodunu alırıq
        const key = event.key;
        
        // Əgər rəqəm və ya operator basılıbsa
        if (/[0-9+\-*/.=]/.test(key)) {
            // Enter və ya = bərabərlik üçündür
            if (key === 'Enter' || key === '=') {
                calculate();
            } else {
                appendToDisplay(key);
            }
        }
        // Backspace basılıbsa
        else if (key === 'Backspace') {
            deleteLast();
        }
        // Escape basılıbsa
        else if (key === 'Escape') {
            clearDisplay();
        }
    });
};