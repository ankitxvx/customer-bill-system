// Dashboard functionality
let currentUser = JSON.parse(localStorage.getItem('currentUser'));
let selectedBills = [];
let complaints = JSON.parse(localStorage.getItem('complaints')) || [];

// Sample bills data matching the screenshot format
const sampleBills = [
    {
        id: 'EB001',
        consumerNumber: '113456789023',
        dueAmount: 0.00,
        payableAmount: 0.00
    },
    {
        id: 'EB002', 
        consumerNumber: '567834521321',
        dueAmount: 0.00,
        payableAmount: 0.00
    },
    {
        id: 'EB003',
        consumerNumber: '112233445662',
        dueAmount: 2028.00,
        payableAmount: 2028.00
    }
];

// Complaint categories mapping
const complaintCategories = {
    billing: ['Incorrect Bill Amount', 'Late Bill Generation', 'Payment Issues', 'Meter Reading Error'],
    voltage: ['Low Voltage', 'High Voltage', 'Voltage Fluctuation', 'Power Quality Issues'],
    disruption: ['Frequent Power Cuts', 'Unscheduled Outages', 'Long Duration Outages', 'Load Shedding Issues'],
    streetlight: ['Street Light Not Working', 'New Street Light Request', 'Street Light Maintenance', 'Bulb Replacement'],
    pole: ['Damaged Pole', 'Leaning Pole', 'New Pole Installation', 'Pole Maintenance']
};

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('welcomeUser').textContent = currentUser.customerName;
    loadBills();
    showHome();
});

// Navigation functions
function showHome() {
    hideAllSections();
    document.getElementById('homeSection').style.display = 'block';
}

function showPayBill() {
    hideAllSections();
    document.getElementById('payBillSection').style.display = 'block';
    loadBills();
}

function showRegisterComplaint() {
    hideAllSections();
    document.getElementById('registerComplaintSection').style.display = 'block';
}

function showComplaintStatus() {
    hideAllSections();
    document.getElementById('complaintStatusSection').style.display = 'block';
}

function hideAllSections() {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.display = 'none';
    });
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Bill management functions
function loadBills() {
    const billsTableBody = document.getElementById('billsTableBody');
    billsTableBody.innerHTML = '';
    
    sampleBills.forEach(bill => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${bill.consumerNumber}</td>
            <td><input type="checkbox" value="${bill.id}" onchange="toggleBillSelection('${bill.id}', ${bill.payableAmount}, '${bill.consumerNumber}')"></td>
            <td>${bill.dueAmount.toFixed(2)}</td>
            <td>${bill.payableAmount.toFixed(2)}</td>
        `;
        billsTableBody.appendChild(row);
    });
    
    updateTotalAmount();
}

function toggleBillSelection(billId, amount, consumerNumber) {
    const checkbox = event.target;
    if (checkbox.checked) {
        selectedBills.push({ 
            id: billId, 
            amount: amount, 
            consumerNumber: consumerNumber,
            billNumber: Math.floor(10000000 + Math.random() * 90000000).toString().substring(0, 7)
        });
    } else {
        selectedBills = selectedBills.filter(bill => bill.id !== billId);
    }
    updateTotalAmount();
}

function updateTotalAmount() {
    const total = selectedBills.reduce((sum, bill) => sum + bill.amount, 0);
    document.getElementById('totalAmount').textContent = total.toFixed(2);
    
    const proceedBtn = document.getElementById('proceedToPayBtn');
    proceedBtn.disabled = selectedBills.length === 0;
}

function proceedToPayment() {
    if (selectedBills.length === 0) {
        alert('Please select at least one bill to proceed.');
        return;
    }
    
    const billAmount = selectedBills.reduce((sum, bill) => sum + bill.amount, 0);
    const totalPayable = billAmount; // No PG charge shown in screenshot
    
    document.getElementById('billAmount').textContent = billAmount.toFixed(2);
    document.getElementById('totalPayableAmount').textContent = totalPayable.toFixed(2);
    
    // Update selected bill info table
    const selectedBill = selectedBills[0]; // Show first selected bill
    document.getElementById('selectedBillInfo').innerHTML = `
        <td>${selectedBill.consumerNumber}</td>
        <td>${selectedBill.billNumber}</td>
        <td>Rs. ${selectedBill.amount.toFixed(0)}</td>
    `;
    
    hideAllSections();
    document.getElementById('paymentSection').style.display = 'block';
}

function showPayment() {
    hideAllSections();
    document.getElementById('paymentSection').style.display = 'block';
}

function showCardDetails() {
    const totalPayable = parseFloat(document.getElementById('totalPayableAmount').textContent);
    document.getElementById('cardPaymentAmount').textContent = totalPayable.toFixed(2);
    
    hideAllSections();
    document.getElementById('cardDetailsSection').style.display = 'block';
}

// Card details form submission
document.getElementById('cardDetailsForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const cardNumber = formData.get('cardNumber').replace(/\s/g, '');
    
    // Basic card validation
    if (cardNumber.length < 12) {
        alert('Please enter a valid card number.');
        return;
    }
    
    // Simulate payment processing
    setTimeout(() => {
        const transactionId = '345980345';
        const receiptNumber = '213456789076';
        const transactionDate = '2022-02-10';
        const transactionTime = '12:05:18:78';
        const totalPayable = parseFloat(document.getElementById('totalPayableAmount').textContent);
        const selectedBill = selectedBills[0];
        
        // Update paid amount
        document.getElementById('paidAmount').textContent = totalPayable.toFixed(1);
        
        // Display transaction table
        document.getElementById('transactionTableBody').innerHTML = `
            <tr>
                <td>${transactionId}</td>
                <td>${receiptNumber}</td>
                <td>${transactionDate}<br>${transactionTime}</td>
                <td>DC</td>
                <td>Registered User</td>
                <td>EFG Payment Gateway</td>
                <td>ABC</td>
                <td>${selectedBill.consumerNumber}</td>
                <td>₹ ${totalPayable.toFixed(1)}</td>
            </tr>
        `;
        
        // Mark bills as paid (simulate)
        selectedBills = [];
        updateTotalAmount();
        
        hideAllSections();
        document.getElementById('transactionSection').style.display = 'block';
        
        // Reset form
        this.reset();
    }, 2000);
    
    // Show loading message
    alert('Processing payment... Please wait.');
});

function downloadReceipt() {
    const transactionInfo = document.getElementById('transactionTableBody').innerText;
    const receiptContent = `
ELECTRICITY BILL PAYMENT RECEIPT
================================

Customer Details:
Name: ${currentUser.customerName}
Consumer ID: ${currentUser.consumerId}

KSEB ONLINE PAYMENT - TRANSACTION DETAILS
${transactionInfo}

Thank you for your payment!
    `;
    
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Receipt_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Complaint management functions
function updateCategory() {
    const complaintType = document.getElementById('complaintType').value;
    const categorySelect = document.getElementById('category');
    
    categorySelect.innerHTML = '<option value="">Select Category</option>';
    
    if (complaintType && complaintCategories[complaintType]) {
        complaintCategories[complaintType].forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categorySelect.appendChild(option);
        });
    }
}

function resetComplaintForm() {
    document.getElementById('complaintForm').reset();
    document.getElementById('category').innerHTML = '<option value="">Select Category</option>';
}

// Generate complaint ID
function generateComplaintId() {
    return 'COMP' + Date.now();
}

// Handle complaint form submission
document.getElementById('complaintForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const complaintId = generateComplaintId();
    
    const complaint = {
        id: complaintId,
        type: formData.get('complaintType'),
        category: formData.get('category'),
        contactPerson: formData.get('contactPerson'),
        landmark: formData.get('landmark'),
        consumerNo: formData.get('consumerNo'),
        description: formData.get('problemDescription'),
        mobile: formData.get('complaintMobile'),
        address: formData.get('address'),
        status: 'Submitted',
        dateSubmitted: new Date().toLocaleDateString(),
        customerId: currentUser.customerId
    };
    
    complaints.push(complaint);
    localStorage.setItem('complaints', JSON.stringify(complaints));
    
    // Display success message
    document.getElementById('complaintDetails').innerHTML = `
        <div class="complaint-success-info">
            <p><strong>Complaint ID:</strong> ${complaintId}</p>
            <p><strong>Type:</strong> ${complaint.type}</p>
            <p><strong>Category:</strong> ${complaint.category}</p>
            <p><strong>Status:</strong> <span style="color: green;">${complaint.status}</span></p>
            <p><strong>Date Submitted:</strong> ${complaint.dateSubmitted}</p>
            <p style="margin-top: 15px; font-style: italic;">
                Your complaint has been registered successfully. 
                You will receive updates on the provided mobile number and email.
            </p>
        </div>
    `;
    
    hideAllSections();
    document.getElementById('complaintSuccessSection').style.display = 'block';
    
    // Reset form
    this.reset();
    resetComplaintForm();
});

// Search complaint function
function searchComplaint() {
    const complaintId = document.getElementById('searchComplaintId').value.trim();
    const resultDiv = document.getElementById('complaintStatusResult');
    
    if (!complaintId) {
        alert('Please enter a complaint ID.');
        return;
    }
    
    const complaint = complaints.find(c => c.id === complaintId);
    
    if (complaint) {
        resultDiv.innerHTML = `
            <div class="complaint-status-info">
                <h3>Complaint Details</h3>
                <p><strong>Complaint ID:</strong> ${complaint.id}</p>
                <p><strong>Type:</strong> ${complaint.type}</p>
                <p><strong>Category:</strong> ${complaint.category}</p>
                <p><strong>Description:</strong> ${complaint.description}</p>
                <p><strong>Contact Person:</strong> ${complaint.contactPerson}</p>
                <p><strong>Mobile:</strong> ${complaint.mobile}</p>
                <p><strong>Address:</strong> ${complaint.address}</p>
                <p><strong>Date Submitted:</strong> ${complaint.dateSubmitted}</p>
                <p><strong>Status:</strong> <span style="color: orange;">${complaint.status}</span></p>
                <p style="margin-top: 15px; font-style: italic;">
                    Your complaint is being processed. You will be contacted soon.
                </p>
            </div>
        `;
    } else {
        resultDiv.innerHTML = `
            <div class="complaint-not-found">
                <p style="color: red;">Complaint ID not found. Please check the ID and try again.</p>
            </div>
        `;
    }
}

// Format inputs
document.addEventListener('DOMContentLoaded', function() {
    // Card number formatting
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            if (formattedValue.length <= 19) {
                e.target.value = formattedValue;
            }
        });
    }
    
    // Numeric inputs
    const numericInputs = ['consumerNo', 'complaintMobile', 'cvv', 'expiryMonth', 'expiryYear'];
    numericInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('input', function(e) {
                e.target.value = e.target.value.replace(/[^0-9]/g, '');
            });
        }
    });
    
    // Expiry month validation
    const expiryMonth = document.getElementById('expiryMonth');
    if (expiryMonth) {
        expiryMonth.addEventListener('input', function(e) {
            let value = parseInt(e.target.value);
            if (value > 12) {
                e.target.value = '12';
            }
        });
    }
});
