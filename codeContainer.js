export const DeletionCode = `
void deleteElement(int arr[], int &length, int index) {
    if (index < 0 || index >= length) {
        cout << "Invalid index!" << endl;
        return;
    }

    // Shift elements to the left
    for (int i = index; i < length - 1; ++i) { 
        arr[i] = arr[i + 1];
    }

    arr[length - 1] = 0; // Optional: clear last element

    --length; // Decrease the logical length
}`;

export const linearSearchCode = `
int linearSearch(int arr[], int size, int target) {
    if (size == 0) {
        cout << "Error: array is empty!" << endl;
        return -1;
    }

    for (int i = 0; i < size; ++i) {
        if (arr[i] == target) {
            return i;
        }
    }

    cout << "Error: value does not exist!" << endl;
    return -1;
}
`;

export const updationInArrayCode = `
void updateElement(int arr[], int size, int index, int newValue) {
    // Check if the index is within the valid range (0 to size - 1)
    if (index < 0 || index >= size)
        cout << "Invalid index";
    else
        arr[index] = newValue;   // Update value if index is valid
}`;

export const insertionInArrayCode = `
bool insertElement(int arr[], int& size, int capacity, int index, int value) {
    // Check if there is space and the index is valid
    if (size >= capacity) {
        cout << "Array is full";
        return false;
    }
    if (index < 0 || index > size) {
        cout << "Invalid index";
        return false;
    }
    // Shift elements to the right to make space
    for (int i = size; i > index; --i)
        arr[i] = arr[i - 1];
    \n
    arr[index] = value;  // Insert new element
    ++size;              // Increase size tracker
    return true;
}`;

export const insertAtTailInSingleLinkListCode =
    `void insertAtTail(Node*& head, Node*& tail, int val) {
    Node* newNode = new Node(val);

    if (!head) {
        // If list is empty, both head and tail point to the new node
        head = tail = newNode;
    } else {
        tail->next = newNode;  // Link new node at end
        tail = newNode;   // Move tail to new last node
    }
}`;

export const insertAtHeadInSingleLinkListCode =
    `void insertAtHead(Node*& head, Node*& tail, int val) {
    Node* newNode = new Node(val);  // Create new node
    newNode->next = head;           // Point to old head
    head = newNode;                 // Update head
    // If list was empty, update tail too
    if (tail == nullptr)
        tail = newNode;
}`;

export const deleteFromHeadSingleLinkListCode =
    `void deleteFromHead(Node*& head, Node*& tail) {
    if (!head) {
        cout << "List is already empty!";
        return;
    }
    Node* temp = head;
    head = head->next;  // Move head to next node
    if (!head)          // If list is now empty, update tail
        tail = nullptr;
    // Free memory
    delete temp;
}`;

export const deleteFromTailSingleLinkListCode =
    `void deleteFromTail(Node*& head, Node*& tail) {
    // Case 1: Empty list
    if (!head) {
        cout << "List is empty!";
        return;
    }
    // Case 2: Only one node in the list
    if (head == tail) {
        delete head;            // Delete the single node
        head = tail = nullptr;  // Set both head and tail to null
        return;
    }
    // Case 3: More than one node
    Node* temp = head;
    // Traverse to the second-last node
    while (temp->next != tail)
        temp = temp->next;

    delete tail;          // Delete the last node
    tail = temp;          // Update tail to second-last node
    tail->next = nullptr; // Set new tail's next to null
}`;

export const searchInSingleLinkList =
    `bool searchInList(Node* head, int key) {
    Node* temp = head;
    // Traverse the list
    while (temp) {
        if (temp->data == key)
            return true;  // Value found
        temp = temp->next;
    }
    return false;  // Value not found
}`;

export const updationInSingleLinkListCode =
    `bool updationInList(Node* head, int key, int newValue) {
    Node* temp = head;
    // Traverse the list
    while (temp) {
        if (temp->data == key){
            temp->data = newValue;
            return true;  // Value found
        }
        temp = temp->next;
    }
    return false;  // Value not found
}`;

export const codeContainer = document.getElementById('codeContainer');
export const errorMessageCntn = document.getElementById('errorMessageCntn');

export function codeUpdater(code) {
    codeContainer.innerHTML = '';
    const lines = code.split('\n');
    for (let i = 0; i < lines.length; i++) {
        const lineDiv = document.createElement('div');
        lineDiv.classList.add('code-line');

        const lineContent = document.createElement('span');
        lineContent.textContent = lines[i];

        lineDiv.appendChild(lineContent);
        codeContainer.appendChild(lineDiv);
    }
}

codeUpdater("Code Panel");