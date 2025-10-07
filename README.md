# Web3Forms React Demo

This project is a demonstration of how to integrate a universal contact form into a React application using [Web3Forms](https://web3forms.com).

## Features

- A simple and clean contact form.
- Integration with the Web3Forms API for form submissions.
- Built with React and Vite for a fast development experience.

## How to Use

To get this project up and running on your local machine, follow these steps:

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/web3forms-demo.git
    cd web3forms-demo
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Get your Web3Forms Access Key:**

    Go to [web3forms.com](https://web3forms.com) and create a new form to get your access key.

4.  **Update the Access Key:**

    Open `src/App.jsx` and replace the placeholder access key with your own:

    ```javascript
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");
    ```

5.  **Run the development server:**

    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Important Links

- **Web3Forms Website:** [https://web3forms.com](https://web3forms.com)
- **Web3Forms Documentation for React:** [https://docs.web3forms.com/getting-started/framework-guides/react](https://docs.web3forms.com/getting-started/framework-guides/react)