// procurementValidation.js

// ===============================
// Sample User Input (WITH ERRORS)
// ===============================
const procurementRequest = {
    requesterName: "",
    department: "IT",
    itemDescription: "Laptop",
    quantity: -5,
    unitPrice: "abc",
    supplierName: "",
    procurementDate: "32/13/2025",
    approvalStatus: "Approved"
};

// ===============================
// Helper function for colored logs
// ===============================
const logError = (message) =>
    console.log("\x1b[31m[ERROR]\x1b[0m " + message);

// ===============================
// Validation Function
// ===============================
function validateProcurementRequest(request) {
    let hasError = false;

    // Required text fields
    if (!request.requesterName) {
        logError("Requester Name is required.");
        hasError = true;
    }

    if (!request.department) {
        logError("Department is required.");
        hasError = true;
    }

    if (!request.itemDescription) {
        logError("Item Description is required.");
        hasError = true;
    }

    if (!request.supplierName) {
        logError("Supplier Name cannot be empty.");
        hasError = true;
    }

    // Quantity validation
    if (
        typeof request.quantity !== "number" ||
        request.quantity <= 0
    ) {
        logError("Quantity must be a positive number greater than zero.");
        hasError = true;
    }

    // Unit price validation
    if (
        request.unitPrice === "" ||
        isNaN(Number(request.unitPrice)) ||
        Number(request.unitPrice) <= 0
    ) {
        logError("Unit Price must be a positive numeric value.");
        hasError = true;
    }

    // Date format check (DD/MM/YYYY)
    const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
    if (!dateRegex.test(request.procurementDate)) {
        logError("Invalid date format. Please use DD/MM/YYYY.");
        hasError = true;
    } else {
        // Real calendar date validation
        const [day, month, year] = request.procurementDate
            .split("/")
            .map(Number);

        const date = new Date(year, month - 1, day);

        if (
            date.getFullYear() !== year ||
            date.getMonth() !== month - 1 ||
            date.getDate() !== day
        ) {
            logError("Invalid calendar date.");
            hasError = true;
        }
    }

    // Approval rule
    if (request.approvalStatus === "Approved" && hasError) {
        logError("Request cannot be approved before validation is completed.");
    }

    return hasError;
}

// ===============================
// Execution
// ===============================
const hasError = validateProcurementRequest(procurementRequest);

// Total Amount calculation
if (
    procurementRequest.quantity > 0 &&
    !isNaN(Number(procurementRequest.unitPrice))
) {
    const total =
        procurementRequest.quantity *
        Number(procurementRequest.unitPrice);

    console.log("Total Amount:", total);
} else {
    logError(
        "Total Amount cannot be calculated due to invalid Quantity or Unit Price."
    );
}

// Final status
if (hasError) {
    console.log(
        "\n\x1b[41m\x1b[37m Procurement Request Submission Failed \x1b[0m"
    );
} else {
    console.log(
        "\n\x1b[42m\x1b[30m Procurement Request Submitted Successfully \x1b[0m"
    );
}
