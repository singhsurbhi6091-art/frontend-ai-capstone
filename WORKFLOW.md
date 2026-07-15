# AI-Assisted Workflow Comparison

## Round 1 – Simple Prompt

In the first round, I used a very simple prompt: "Create a simple React settings form." The AI generated a working React application with a basic settings form. It included fields like display name, email, theme selection, and save/reset buttons. The generated code worked correctly, but it had a simple structure and limited validation. Some files contained multiple responsibilities, making the project less modular.

## Round 2 – Detailed Prompt

In the second round, I used a detailed prompt with clear requirements. I specified validation rules, accessibility, reusable components, semantic HTML, responsiveness, and better project organization. Because the instructions were more specific, the AI generated a much better project structure. It created reusable components such as TextField, SelectField, CheckboxField, FormActions, and SuccessAlert. Validation logic was separated into utility files, making the project easier to maintain.

## Comparison

Round 2 produced cleaner, more maintainable, and more scalable code than Round 1. The application became easier to understand because responsibilities were separated into different components. Validation improved user experience, and semantic labels increased accessibility. Although Round 2 generated more files, the overall project quality was significantly better.

## AI Mistake Found

The AI initially generated only a basic form in Round 1 without strong validation or reusable components. During review, I noticed these limitations. By providing a more detailed prompt in Round 2, the generated solution became much more complete.

## What I Learned

This exercise showed that AI performs much better when given clear and detailed instructions. Writing precise prompts, reviewing generated code, verifying functionality, and organizing components properly are essential steps in an AI-assisted development workflow.