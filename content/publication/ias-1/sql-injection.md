---
title: SQL Injection
tags: [course/ias-1, type/notes, status/done]
---

> **Summary:** [[publication/concepts/sql-injection|SQL Injection]] (CWE-89) happens when untrusted input is concatenated into an SQL query so attackers can inject their own SQL. [[publication/concepts/prepared-statement|Prepared statements]] are the strongest defense, backed by input validation and least privilege.

## $ learning objectives

- Define SQL injection (CWE-89) and explain how externally influenced input can alter SQL commands.
- Identify at least three consequences, such as unauthorized data access or system compromise.
- Describe four mitigation techniques, including parameterized queries and input validation.
- Recognize code patterns that are susceptible to SQL injection and refactor them with secure coding practices.

## $ what is sql?

- [[publication/concepts/sql|SQL]] stands for Structured Query Language, the standard language for interacting with relational databases.
- It is used to retrieve data (find user information), insert new data (register a user), update existing data (change a password) and delete data (remove an old record).
- The most basic command looks up values in a table that match a search criterion: `SELECT [column(s)] FROM [table] WHERE [search_criteria]`.
- The database evaluates each row and shows the rows for which the criterion is true. Example: `SELECT first_name FROM users WHERE userid = 2`.

## $ the injection: what does it mean?

- Imagine giving someone instructions while a malicious actor secretly adds their own instructions to yours.
- The system then executes both your intended instructions and the attacker's.
- In SQL, the instructions are SQL commands and the malicious actor is often an attacker who provides specially crafted input.

## $ sql injection

![[images/ias-1/sqli-diagram.png|Input data interpreted as an SQL command]]

- Improper neutralization of special elements used in an SQL command.
- It occurs when an application takes untrusted data (such as a user's input) and uses it to build an SQL query without properly cleaning or "neutralizing" it.
- This lets attackers "inject" their own SQL code into the query.

## $ how does it happen? the core vulnerability

![[images/ias-1/sqli-login-injection.png|Login fields turned into a query that is always true]]

- **Key problem:** applications often build SQL queries by directly concatenating strings, including parts that come from user input, for example `query = "SELECT * FROM products WHERE name = '" + userInputName + "';"`.
- **The danger:** if `userInputName` contains special SQL characters (quotes `'`, semicolons `;`, dashes `--`), it can break the intended query structure and insert new commands.
- SQL injection vulnerabilities arise when applications fail to treat user-supplied input as potentially hostile before putting it into database queries. The slide shows the xkcd "Bobby Tables" comic as its illustration.

## $ the login bypass

- **Scenario:** a login form asks for a username and password.
- **Intended query:** `SELECT * FROM users WHERE username = 'USER_INPUT' AND password = 'PASSWORD_INPUT';`
- **Legitimate input:** username `alice`.
- **Malicious input (username field):** `' OR '1'='1`
- **Resulting query:** `SELECT * FROM users WHERE username = '' OR '1'='1' AND password = 'PASSWORD_INPUT';`
- **Explanation:** `'1'='1'` is always true, which makes the WHERE clause true for all users, potentially logging the attacker in as the first user or granting access. The exact behavior depends on the SQL structure and the database.

## $ why is it so dangerous? the impact

- **Data breach:** attackers can steal sensitive information such as user credentials, credit card numbers and personal details.
- **Data loss or corruption:** attackers can modify or delete data.
- **Loss of accountability:** actions can be performed that are difficult to trace back to the attacker.
- **Denial of service:** queries that overload the database can make the application unavailable.
- **Full system compromise:** in some cases an attacker can take complete control of the database server or even the web server.

## $ primary mitigation techniques

1. **Prepared statements (parameterized queries).** The database compiles the SQL structure first, then takes user input as distinct parameters, not as executable code. This is the most effective prevention because input is treated as data only. Conceptual example: `SELECT * FROM users WHERE username = ? AND status = ?;` then bind the user input to each `?`. See [[publication/concepts/prepared-statement|Prepared Statement (Parameterized Query)]] and [[publication/concepts/parameterization|Parameterization]].
2. **Input validation.** Check that input matches expected patterns (type, length, format, allowed characters) and reject anything that does not. This reduces the attack surface early. Examples: allowlisting characters, checking that a number really is a number. See [[publication/concepts/input-validation-security|Input Validation (Security)]].
3. **Stored procedures, used safely.** Pre-compiled SQL stored in the database can abstract database logic and limit direct SQL construction in the application layer. Caution: they can still be vulnerable if they build dynamic SQL inside. See [[publication/concepts/stored-procedure|Stored Procedure]].
4. **Escaping user-supplied input (use with extreme caution).** Add backslashes or other characters before special SQL characters (for example `'` becomes `\'`). It is a fallback when prepared statements are not feasible, but it is complex, error-prone, often specific to the database type, and generally less secure than prepared statements. See [[publication/concepts/sql-escaping|Escaping User-Supplied Input (SQL)]].

## $ conclusion

- SQL injection is a critical vulnerability where attackers manipulate database queries by injecting malicious SQL through user input.
- The impact can be severe: data breaches, data loss, unauthorized access and even complete system compromise.
- It stems from improperly handling user-supplied data when constructing SQL queries.
- Prepared statements (parameterized queries) are the strongest defense.
- Implement robust input validation.
- Use the [[publication/concepts/principle-of-least-privilege|Principle of Least Privilege]] for database accounts.

## $ key terms

- [[publication/concepts/sql-injection|SQL Injection]]
- [[publication/concepts/sql|SQL]]
- [[publication/concepts/prepared-statement|Prepared Statement (Parameterized Query)]]
- [[publication/concepts/sql-escaping|Escaping User-Supplied Input (SQL)]]

---

Back to the [[publication/ias-1/index|course page]].
