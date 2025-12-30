 function checkPalindrome() {
      const input = document.getElementById("textInput").value;
      const result = document.getElementById("result");

      if (input.trim() === "") {
        result.textContent = "Please enter a value.";
        result.className = "result error";
        return;
      }

      // Remove spaces and special characters, convert to lowercase
      const cleaned = input.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
      const reversed = cleaned.split("").reverse().join("");

      if (cleaned === reversed) {
        result.textContent = `Yes, "${input}" is a palindrome!`;
        result.className = "result success";
      } else {
        result.textContent = `No, "${input}" is not a palindrome.`;
        result.className = "result error";
      }
    }