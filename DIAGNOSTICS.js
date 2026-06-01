// ============================================
// TECHEA DIAGNOSTIC TOOL
// ============================================
// Paste this entire script into the browser console (F12) to diagnose issues

const TecheaDiagnostics = {
    version: '1.0',
    
    runAll: function() {
        console.log('🔍 TECHEA DIAGNOSTICS REPORT');
        console.log('========================================');
        this.checkProducts();
        this.checkStorage();
        this.checkDOM();
        this.checkImages();
        this.checkErrors();
        console.log('========================================');
        console.log('✅ Diagnostics complete. Check console above for details.');
    },
    
    checkProducts: function() {
        console.log('\n📦 PRODUCTS STATUS:');
        if (window.products && window.products.length > 0) {
            console.log(`✅ Products loaded: ${window.products.length} items`);
            console.log('Sample product:', window.products[0]);
            
            // Check for unique IDs
            const ids = window.products.map(p => p.id);
            const uniqueIds = new Set(ids);
            if (ids.length === uniqueIds.size) {
                console.log('✅ All product IDs are unique');
            } else {
                console.warn('⚠️ Duplicate product IDs found');
            }
            
            // Check categories
            const categories = new Set(window.products.map(p => p.category));
            console.log('Categories:', Array.from(categories));
        } else {
            console.error('❌ Products not loaded. Wait a moment and try again.');
        }
    },
    
    checkStorage: function() {
        console.log('\n💾 STORAGE STATUS:');
        try {
            localStorage.setItem('__test__', 'test');
            localStorage.removeItem('__test__');
            console.log('✅ localStorage is working');
            
            // Check for saved data
            const keys = Object.keys(localStorage);
            if (keys.length > 0) {
                console.log('Stored data keys:', keys);
                keys.forEach(key => {
                    console.log(`  ${key}: ${localStorage.getItem(key).substring(0, 50)}...`);
                });
            } else {
                console.log('No stored data yet');
            }
        } catch (e) {
            console.error('❌ localStorage error:', e.message);
        }
    },
    
    checkDOM: function() {
        console.log('\n🎨 DOM ELEMENTS:');
        const elements = [
            'catalogGrid',
            'laptopScroll',
            'audioScroll',
            'cameraScroll',
            'mainImage',
            'searchBox',
            'navbar'
        ];
        
        elements.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                console.log(`✅ #${id} found`);
            } else {
                console.warn(`⚠️ #${id} not found (not on this page)`);
            }
        });
    },
    
    checkImages: function() {
        console.log('\n🖼️ IMAGE LOADING:');
        const images = document.querySelectorAll('img');
        console.log(`Total images on page: ${images.length}`);
        
        let loaded = 0;
        let failed = 0;
        let loading = 0;
        
        images.forEach((img, index) => {
            if (img.complete) {
                if (img.naturalHeight > 0) {
                    loaded++;
                } else {
                    failed++;
                }
            } else {
                loading++;
            }
        });
        
        console.log(`  ✅ Loaded: ${loaded}`);
        console.log(`  ⏳ Loading: ${loading}`);
        console.log(`  ❌ Failed: ${failed}`);
    },
    
    checkErrors: function() {
        console.log('\n⚠️ JAVASCRIPT ERRORS:');
        if (window.__jsErrors && window.__jsErrors.length > 0) {
            console.error(`Found ${window.__jsErrors.length} errors:`);
            window.__jsErrors.forEach(err => console.error(err));
        } else {
            console.log('No errors logged');
        }
    },
    
    testProductPage: function(productId = 1) {
        console.log(`\n🧪 TESTING PRODUCT PAGE (ID: ${productId}):`);
        if (!window.products || window.products.length === 0) {
            console.error('Products not loaded yet');
            return;
        }
        
        const product = window.products.find(p => p.id === productId);
        if (product) {
            console.log('✅ Product found:', product.name);
            console.log('  Price:', product.price);
            console.log('  Category:', product.category);
            console.log('  Images:', product.images.length);
        } else {
            console.error(`❌ Product ID ${productId} not found`);
        }
    },
    
    getReport: function() {
        console.log('\n📋 QUICK SUMMARY:');
        const summary = {
            productsLoaded: window.products && window.products.length > 0,
            storageWorking: true,
            imagesCount: document.querySelectorAll('img').length,
            currentPage: document.title,
            userAgent: navigator.userAgent.substring(0, 50)
        };
        
        // Test storage
        try {
            localStorage.setItem('__test__', 'test');
            localStorage.removeItem('__test__');
        } catch (e) {
            summary.storageWorking = false;
        }
        
        console.table(summary);
        return summary;
    }
};

// Also set up error logging
window.__jsErrors = window.__jsErrors || [];
window.addEventListener('error', (event) => {
    window.__jsErrors.push({
        message: event.message,
        source: event.filename,
        line: event.lineno,
        time: new Date().toLocaleTimeString()
    });
});

console.log('✅ Diagnostics tool loaded. Run: TecheaDiagnostics.runAll()');
