// admin-scanner.js
function renderAdminScanner(container) {
    const user = api.getUser();
    if(!user || user.role !== 'admin') return window.location.hash = '#/admin/login';

    container.innerHTML = `
        <div class="app-container p-4 text-center">
            <h2 class="mb-2 text-primary">Scan user QR code</h2>
            <p class="text-muted mb-6">Align the user's digital receipt within the frame.</p>
            
            <div id="qr-reader" class="mb-6" style="width: 100%; border-radius: var(--radius-md); overflow: hidden;"></div>
            
            <div class="form-group text-left mt-4">
                <label class="form-label">Or enter Order ID manually</label>
                <input type="text" id="manualOrderId" class="form-control" placeholder="e.g. 12">
            </div>
            
            <button class="btn btn-primary mt-2" onclick="verifyManual()">Verify Order</button>
            <button class="btn btn-outline mt-4" id="cancelScanBtn">Cancel</button>
        </div>
    `;

    // Initialize QR Scanner
    let html5QrcodeScanner = null;
    
    // Give DOM a moment to render the #qr-reader div
    setTimeout(() => {
        if (typeof Html5QrcodeScanner !== 'undefined') {
            html5QrcodeScanner = new Html5QrcodeScanner(
                "qr-reader", 
                { fps: 10, qrbox: {width: 250, height: 250} },
                /* verbose= */ false
            );
            
            html5QrcodeScanner.render(onScanSuccess, onScanFailure);
        } else {
            document.getElementById('qr-reader').innerHTML = '<div class="p-4 bg-surface-container">Camera scanner failed to load. Please use manual input.</div>';
        }
    }, 100);

    function onScanSuccess(decodedText, decodedResult) {
        // Stop scanning once we get a result
        if(html5QrcodeScanner) {
            html5QrcodeScanner.clear();
        }
        window.location.hash = '#/admin/verify?id=' + decodedText;
    }

    function onScanFailure(error) {
        // handle scan failure, usually better to ignore and keep scanning
    }

    window.verifyManual = () => {
        const id = document.getElementById('manualOrderId').value;
        if(id) {
            if(html5QrcodeScanner) html5QrcodeScanner.clear();
            window.location.hash = '#/admin/verify?id=' + id;
        }
    };

    document.getElementById('cancelScanBtn').addEventListener('click', () => {
        if(html5QrcodeScanner) html5QrcodeScanner.clear();
        window.location.hash = '#/admin/dashboard';
    });
}
