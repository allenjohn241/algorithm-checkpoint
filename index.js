BEGIN

    // Initialize counters
    SET length_counter ← 0
    SET word_counter ← 1
    SET vowel_counter ← 0

    // Read the sentence ending with a period
    READ sentence

    FOR each character ch in sentence DO

        // Count total characters
        INCREMENT length_counter

        // Count words (spaces separate words)
        IF ch = ' ' THEN
            INCREMENT word_counter
        ENDIF

        // Count vowels (both uppercase and lowercase)
        IF ch = 'a' OR ch = 'e' OR ch = 'i' OR ch = 'o' OR ch = 'u'
           OR ch = 'A' OR ch = 'E' OR ch = 'I' OR ch = 'O' OR ch = 'U' THEN
            INCREMENT vowel_counter
        ENDIF

        // Stop when the period is reached
        IF ch = '.' THEN
            BREAK
        ENDIF

    END FOR

    // Output results
    PRINT "Length of sentence = ", length_counter
    PRINT "Number of words = ", word_counter
    PRINT "Number of vowels = ", vowel_counter

END
