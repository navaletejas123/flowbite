export const capitalizeString = (inputString) => {
    // Check if the input is a valid string
    if (typeof inputString !== "string" || inputString.length === 0) {
      return inputString; // Return the input as is
    }
  
    // Split the input string by space or underscore
    const words = inputString.split(/[ _-]+/);
  
    // Capitalize each word
    const capitalizedWords = words.map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
  
    // Join the capitalized words back into a string
    const capitalizedString = capitalizedWords.join(' ');
  
    return capitalizedString;
  };
  