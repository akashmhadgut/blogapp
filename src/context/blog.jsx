import { createContext } from "react";
import { useContext, useState } from "react";
const BlogContext=createContext();
let blogs = [
  {
    id: 1,
    title: "Introduction to HTML",
    image: "./images/img_1.jpg",
    category: "html",
    author: "Billie",
    description: "HTML (HyperText Markup Language) is the standard language used to create and structure content on the web. It forms the backbone of most websites and helps define how content is displayed in the browser. When starting out with HTML, it’s essential to understand its basic structure: elements, tags, and attributes. Tags are used to define different parts of a webpage, like headings, paragraphs, links, and images. These tags are enclosed in angle brackets, such as <p> for paragraphs or <h1> for main headings. Most HTML elements have an opening and a closing tag, like <p> and </p>. HTML documents begin with a <!DOCTYPE html> declaration followed by the <html> tag that wraps the whole document. Inside it, the <head> section contains metadata and links to stylesheets or scripts, while the <body> section contains the visible content. A well-structured HTML page also includes semantic elements that describe their purpose, such as <header>, <footer>, <main>, and <article>. This helps with SEO and accessibility. As a beginner, you can start by creating a simple HTML page with a title, headings, paragraphs, and an image. Save the file with a .html extension and open it in a browser to view your content. Understanding HTML is crucial because it sets the foundation for CSS (styling) and JavaScript (interactivity). With consistent practice, you'll be able to create structured, semantic, and accessible web pages from scratch. In this guide, we’ll take you through each of these basics step by step with examples and practical exercises to help you grasp the core concepts quickly."
  },
  {
    id: 2,
    title: "HTML Forms Explained",
    image: "./images/img_2.png",
    category: "html",
    author: "Samantha",
    description: "HTML forms are essential for collecting user input on websites. Whether you're creating a login page, contact form, or survey, understanding how forms work is fundamental to web development. A form is defined using the <form> tag, and inside it, you can use various input elements like <input>, <textarea>, <select>, <button>, and more. Each of these inputs has specific attributes like type, name, placeholder, and value, which define how they behave. The form tag also includes an action attribute that specifies where to send the form data and a method attribute that determines how the data is sent—commonly via GET or POST. GET appends the data to the URL, making it visible, while POST sends it in the body of the HTTP request, offering better security for sensitive data. You can create text fields, checkboxes, radio buttons, and dropdown menus using specific input types. Labels are crucial for accessibility and should be associated with their inputs using the for attribute. For example, <label for='email'>Email</label> and <input type='email' id='email'>. You can also use fieldsets and legends to group related fields together. HTML5 introduced new input types like email, url, date, and number, which enhance user experience and simplify validation. Validations can be added using required, min, max, pattern, and similar attributes to ensure users submit valid data. Styling forms using CSS and enhancing them with JavaScript for interactivity and validation takes your forms to the next level. In this guide, you'll build multiple sample forms and understand how to structure them effectively."
  },
  
  {
    id: 3,
    title: "HTML5 Semantic Tags",
    image: "./images/img_3.jpg",
    category: "html",
    author: "John Doe",
    description: "HTML5 semantic tags are essential for building well-structured, accessible, and SEO-friendly web pages. Unlike traditional <div> or <span> elements, semantic tags convey meaningful information about the content enclosed within them. Tags like <header>, <footer>, <article>, <section>, <nav>, and <aside> help both browsers and developers understand the layout and role of each part of the webpage. This results in improved SEO rankings, better accessibility for screen readers, and more readable code for future developers. For instance, using <article> for blog posts and <section> for distinct parts of your page organizes content logically. The <nav> tag clearly defines navigation menus, while <footer> usually contains contact info, links, or disclaimers. By incorporating these tags into your structure, you help define your webpage's hierarchy and context. HTML5 semantic tags also support responsive design, as they allow CSS and JavaScript to target elements based on their semantic purpose. For developers working on large-scale projects or collaborating in teams, using semantic tags results in cleaner and easier-to-maintain codebases. As search engines like Google crawl pages, semantic tags also contribute to better indexing and relevance in search results. In short, mastering semantic tags is not just about following standards—it’s about improving user experience, accessibility, SEO, and overall site maintainability. This blog post covers real-world use cases, common mistakes to avoid, and best practices when using semantic HTML5 tags. It also includes sample code snippets to demonstrate practical applications, making it easier for both beginners and intermediate developers to understand and implement semantic HTML in their projects."
  },
  {
    id: 4,
    title: "HTML Media Embedding",
    image: "./images/img_4.jpg",
    category: "html",
    author: "Alicia",
    description: "Embedding media in HTML is a powerful way to enrich your web content and create interactive, engaging user experiences. HTML5 introduced dedicated tags like <img>, <audio>, and <video> for embedding different types of media directly into your webpages without relying on external plugins like Flash. The <img> tag is used for displaying images and supports various formats including JPEG, PNG, GIF, and SVG. You can control its size, alt text, and responsiveness with simple attributes or CSS styling. For audio files, the <audio> tag allows you to play sound clips, podcasts, or background music using supported formats like MP3, Ogg, or WAV. Similarly, the <video> tag lets you display video content with playback controls, poster images, captions, and multiple format sources for compatibility across browsers. Embedding media can help explain concepts visually or audibly, increasing retention and engagement. It also improves accessibility when you include text alternatives and subtitles. In this blog, we dive into how to embed media step-by-step, cover useful attributes like autoplay, loop, muted, controls, and preload, and provide working examples. We also address common pitfalls, such as browser compatibility, media file size optimization, and fallback solutions for unsupported media formats. Whether you're building a personal blog, a portfolio, or a multimedia-rich website, understanding how to embed media correctly can dramatically elevate the quality and professionalism of your site. By the end, you'll know how to effectively incorporate and control media to enhance both form and function on your webpages."
  },
  {
    id: 5,
    title: "CSS Basics for Beginners",
    image: "./images/img_5.jpg",
    category: "css",
    author: "Billie",
    description: "CSS (Cascading Style Sheets) is the cornerstone of modern web design, responsible for controlling the appearance and layout of HTML elements. Whether you're a beginner or just brushing up, mastering CSS basics is essential. CSS allows you to apply styles like colors, fonts, spacing, and positioning to HTML elements, helping transform plain HTML into attractive, functional webpages. You start with selectors, which target HTML elements, and then define properties and values. For example, `color: blue;` sets the text color to blue. CSS can be written inline, within a `<style>` tag, or—preferably—linked externally via a `.css` file for better maintainability. Understanding the box model is crucial—it describes how margins, borders, padding, and content interact to determine an element's size and spacing. You'll also learn about layout techniques like block vs. inline elements, floats, positioning (static, relative, absolute, fixed), and display types like `flex` and `grid`. This blog introduces you to common CSS units (px, em, rem, %, vw, vh), color values (hex, rgb, hsl), and pseudo-classes like `:hover` for interactivity. We'll also discuss the importance of writing clean, reusable CSS using class selectors and avoiding specificity conflicts. With hands-on examples and practical tips, you'll see how even simple CSS can drastically improve your site’s look and feel. CSS is not just about style—it's about user experience. By the end of this blog, you’ll be ready to build responsive, well-structured web pages and be equipped to explore more advanced styling techniques in the future."
  },
  {
    id: 6,
    title: "Flexbox Layout in CSS",
    image: "./images/img_6.jpg",
    category: "css",
    author: "Emily",
    description: "Flexbox (Flexible Box Layout) is a modern CSS layout system designed to align, distribute, and arrange items in a container even when their size is unknown or dynamic. It solves many layout problems that were difficult with older techniques like floats or inline-block. Flexbox makes creating responsive, vertically and horizontally centered content straightforward. The core idea is to have a parent container with `display: flex` and then define how its child items behave using various properties. For the parent, you can control direction (`flex-direction`), alignment (`justify-content`, `align-items`, `align-content`), and wrapping (`flex-wrap`). For children, properties like `flex-grow`, `flex-shrink`, `flex-basis`, and `order` determine size, space allocation, and sequence. In this blog, you'll learn step-by-step how to build real-world layouts using Flexbox, including navigation bars, cards, and grids. We'll also cover browser compatibility and performance tips. You'll see how Flexbox eliminates the need for unnecessary CSS hacks and how it integrates seamlessly with media queries for responsive designs. Common pitfalls like overflowing items or misaligned content are explained with solutions. By understanding how Flexbox works under the hood, you'll be better equipped to design fluid layouts that adapt to different screen sizes and orientations. Visual diagrams, code snippets, and challenges included here will reinforce your understanding. Whether you're building a portfolio, dashboard, or e-commerce site, Flexbox is a tool every front-end developer should master. It not only saves time but also enables cleaner, more maintainable code. Start mastering Flexbox today and take your web design skills to the next level."
  },
  {
    id: 7,
    title: "Grid Layout in CSS",
    image: "./images/img_7.jpg",
    category: "css",
    author: "Daniel",
    description: "CSS Grid is a powerful two-dimensional layout system that allows you to design complex, responsive web layouts with ease. Unlike Flexbox, which is best suited for one-dimensional layouts (either rows or columns), CSS Grid works well for layouts that require alignment in both directions. With Grid, you define a grid container and specify columns and rows using `grid-template-columns` and `grid-template-rows`. You can place items precisely using `grid-column` and `grid-row` properties, and use functions like `repeat()`, `minmax()`, and `auto-fit` for responsive control. This blog post takes you through everything you need to know about Grid—from the basics of declaring a grid to advanced layout techniques. You'll learn about named grid lines, implicit vs. explicit grids, grid areas, and alignment properties. We provide practical examples, like building photo galleries, dashboards, and magazine-style layouts. CSS Grid also plays nicely with media queries, making it a great tool for responsive design. We'll show you how to create layouts that adapt fluidly to different screen sizes, ensuring your websites look great on any device. Throughout the blog, you'll get visual explanations, live code snippets, and challenges to practice your skills. By the end, you'll not only understand how to use CSS Grid but also when and why to choose it over other layout methods. Whether you're building a single-page app, blog, or admin panel, mastering CSS Grid will help you create well-structured, visually appealing, and maintainable layouts with confidence."
  },
  {
    id: 8,
    title: "CSS Animations & Transitions",
    image: "./images/img_1.jpg",
    category: "css",
    author: "Riya Sen",
    description: "CSS animations and transitions let you enhance your website's interactivity and user experience by adding motion and visual feedback. Transitions enable smooth changes between property values, like changing background colors or scaling elements when a user hovers. Animations, on the other hand, allow keyframe-driven, multi-step changes for more dynamic effects. You can animate virtually any numeric CSS property, such as position, size, color, and opacity. This blog post guides you through both transitions and animations in CSS, covering syntax, browser compatibility, and practical examples. You'll learn how to use `transition-property`, `duration`, `timing-function`, and `delay` to control the pace of changes. For more complex effects, `@keyframes` lets you define intermediate states, which can be applied using `animation-name`, `duration`, and `iteration-count`. We'll build examples such as buttons that bounce, loaders, and sliding banners. We'll also discuss performance considerations and fallback strategies. CSS animations not only improve aesthetics but can also guide user attention and create intuitive interfaces. Tips for chaining animations, triggering them on scroll or interaction, and combining them with JavaScript are also included. Whether you’re a designer wanting to add flair or a developer aiming to improve usability, this guide gives you the tools and understanding to bring your UI to life. Start using animations the right way to make your site stand out, delight users, and reinforce your brand personality in a subtle yet powerful way."
  },  
{
    id: 8,
    title: "CSS Animations & Transitions",
    image: "./images/img_1.jpg",
    category: "css",
    author: "Riya Sen",
    description: "CSS animations and transitions enhance the visual experience of a website by allowing developers to add smooth, engaging effects to web elements. Transitions are used when a property value changes, allowing it to shift from one state to another over a set duration. For example, you can change a button’s background color when hovered with a smooth fade instead of an abrupt switch. Animations, on the other hand, let you control complex sequences of keyframe-defined steps. With `@keyframes`, you can animate an element from one style to another or through multiple stages. Properties like `animation-name`, `duration`, `timing-function`, and `iteration-count` help control the animation’s behavior. You can loop animations, delay them, or even run them in reverse. This blog explains how to apply transitions with `transition-property`, `transition-duration`, and other related attributes. We'll also cover the differences between `ease`, `linear`, `ease-in-out`, and how they affect the feel of an animation. Real-world examples like bouncing buttons, loading spinners, fading modals, and sliding carousels are provided with code. We'll touch on performance concerns and when to use hardware-accelerated properties like `transform` and `opacity`. You'll also learn to combine CSS animations with JavaScript for added control and to trigger effects on scroll or click events. By mastering CSS animations and transitions, you can make interfaces more intuitive, give visual feedback, and impress users with a polished look. Animations aren’t just eye candy—they’re tools to improve usability and guide attention effectively."
  },
  {
    id: 9,
    title: "JavaScript Basics",
    image: "./images/img_2.png",
    category: "javascript",
    author: "Mike",
    description: "JavaScript is the backbone of interactive web development. It allows developers to add dynamic functionality to websites, making them responsive and user-friendly. In this blog, we cover all the foundational concepts you need to start your JavaScript journey. We begin with variables—how to declare them using `var`, `let`, and `const`, and understand the differences between these declarations. You’ll learn about data types like strings, numbers, booleans, arrays, and objects. We then move on to operators—arithmetic, comparison, and logical—which form the building blocks of programming logic. You'll get familiar with conditionals (`if`, `else`, `switch`) and loops (`for`, `while`) to control the flow of code. We also introduce you to functions—how to define and call them, pass parameters, and return values. JavaScript is an event-driven language, so we explore how to interact with the Document Object Model (DOM) to manipulate HTML elements, handle user inputs, and respond to actions like clicks and form submissions. This blog is packed with examples, explanations, and practice exercises to solidify your understanding. We cover best practices such as writing clean, readable code, and the importance of commenting and debugging. You'll also learn about the browser console and how to use it to test and debug your code. Whether you're a complete beginner or someone brushing up on the basics, this blog lays a strong foundation. Once you grasp these concepts, you'll be ready to move on to more advanced topics like asynchronous programming, ES6 features, and working with APIs."
  },
  {
    id: 10,
    title: "DOM Manipulation",
    image: "./images/img_3.jpg",
    category: "javascript",
    author: "Nina",
    description: "DOM (Document Object Model) manipulation is a critical skill for every front-end developer. It allows you to dynamically change the structure, content, and styling of a web page using JavaScript. The DOM represents a webpage as a tree-like structure where each node is an object corresponding to a part of the document—like elements, text, or attributes. This blog dives deep into selecting elements using methods like `getElementById`, `querySelector`, `getElementsByClassName`, and `querySelectorAll`. Once selected, elements can be modified by changing their `innerHTML`, `textContent`, `style`, or attributes like `src` and `href`. You’ll learn to create new elements (`createElement`), add them to the page (`appendChild`, `insertBefore`), and remove them (`removeChild`). We'll also explore how to use classes (`classList.add`, `remove`, `toggle`) for styling and how to traverse through the DOM using parent and sibling nodes. Real-world examples include creating to-do lists, dynamic forms, modals, and updating content without refreshing the page. We’ll explain best practices like minimizing reflows and repaints for performance optimization. The blog includes interactive demos and mini-projects that reinforce each concept. We'll also highlight the role of DOM manipulation in frameworks like React, where the Virtual DOM improves efficiency. By the end of this guide, you’ll have a strong grasp of how to interact with the DOM and be able to build engaging, dynamic websites that respond to user input and real-time data."
  },
  {
    id: 11,
    title: "JavaScript Events",
    image: "./images/img_4.jpg",
    category: "javascript",
    author: "Aryan",
    description: "JavaScript events are essential for creating interactive web applications. Events are actions or occurrences that happen in the browser—like clicks, keypresses, mouse movements, form submissions, and more—that JavaScript can respond to. This blog introduces you to the basics of handling events using event listeners. You’ll learn how to use `addEventListener` to bind functions to events like `click`, `mouseover`, `keydown`, and `submit`. We'll explain the difference between event handlers set via HTML attributes (`onclick`) versus those added with JavaScript. You'll also explore event propagation—how events bubble up or capture down the DOM tree—and how to control it with `stopPropagation` and `preventDefault`. Practical examples include validating forms in real-time, creating dropdown menus, handling user navigation, and implementing interactive buttons and sliders. We also touch on advanced concepts like event delegation, which improves performance by reducing the number of event listeners. This technique is especially useful for dynamically generated elements. Additionally, we cover custom events and how to dispatch your own events to create decoupled, modular code. Real-world examples and small projects will help reinforce each concept. You'll also learn best practices like avoiding memory leaks, cleaning up listeners when elements are removed, and writing readable, reusable code. Mastering JavaScript events opens up endless possibilities for user interaction and is the key to building responsive, feature-rich web applications. By the end of this blog, you’ll be comfortable using events to bring your static HTML to life."
  },
  {
    id: 12,
    title: "ES6 Features in JavaScript",
    image: "./images/img_5.jpg",
    category: "javascript",
    author: "Rohit",
    description: "ES6 (ECMAScript 2015) introduced powerful new features that modernized JavaScript and made it more readable, concise, and efficient. In this blog, you'll learn about the most important additions and how they can improve your coding experience. We start with `let` and `const`, which provide block-scoped variable declarations, replacing the often-problematic `var`. You'll understand when to use each and the benefits of immutability with `const`. Arrow functions (`() => {}`) are covered next, offering a shorter syntax and lexical `this` binding, which is especially helpful in callbacks and object methods. Template literals using backticks allow multi-line strings and embedded expressions (`${}`), making string concatenation cleaner. Destructuring assignment lets you extract values from arrays or objects into variables in a concise way, improving readability and reducing code repetition. We also dive into the spread (`...`) and rest operators, which simplify working with arrays, objects, and function arguments. ES6 also brought default parameters, enhanced object literals, and new looping constructs like `for...of`. Additionally, we touch on Promises—an essential concept for asynchronous operations—and how they help manage async code more elegantly than nested callbacks. The blog includes real-world examples and side-by-side comparisons with older ES5 syntax to highlight the improvements. You'll also learn when and why to adopt these features in production. By mastering ES6, you not only write cleaner and more modern JavaScript but also align your skills with today’s development standards and frameworks like React and Node.js that heavily use ES6+ syntax."
  } ,
  {
    id: 13,
    title: "React JS Introduction",
    image: "./images/img_6.jpg",
    category: "react",
    author: "Sara",
    description: "React is a powerful JavaScript library developed by Facebook for building fast, interactive, and scalable user interfaces. It focuses on component-based architecture, where the UI is broken into reusable pieces called components. This modular structure makes code more organized and easier to maintain. React uses JSX, a syntax extension that looks similar to HTML, to describe how the UI should appear. Unlike traditional JavaScript, JSX allows you to write HTML directly within JavaScript, which enhances readability and development speed. At the core of React is the concept of the virtual DOM—a lightweight copy of the real DOM. Whenever a state or data change occurs, React efficiently updates only the affected parts of the real DOM, which significantly boosts performance. This blog introduces the basics of React including setting up a development environment, understanding components, rendering elements, and using props and state. Props are used to pass data from parent to child components, while state allows components to maintain and manage internal data that affects rendering. You'll also learn how to use the `create-react-app` tool to quickly scaffold a React project and see your code in action. Real-world examples, such as a simple counter app or a to-do list, will give you hands-on experience with the basics of React. By the end of this blog, you’ll understand how React works, why it’s popular among developers, and how to start building your own React apps. React is a key tool for modern web development and is widely used in both startups and large companies."
  },
  {
    id: 14,
    title: "React Props & State",
    image: "./images/img_7.jpg",
    category: "react",
    author: "Aditya",
    description: "In React, props and state are essential for creating dynamic, interactive components. Props, short for properties, are read-only attributes that are passed from a parent component to a child. They allow components to be reusable and flexible by enabling the parent to control how the child behaves or displays content. For example, a Button component might receive a label via props, allowing the same component to display different text in different contexts. On the other hand, state is used to manage data within a component that can change over time—such as a toggle button, a form input, or a counter. State is initialized in class components using the `this.state` object, but in functional components (modern React), it’s managed using the `useState` hook. This blog explains the differences between props and state with clear examples and when to use each. You'll also learn how to lift state up—moving state to a common ancestor so multiple components can share and update the same data. Practical applications include toggling a dark/light theme, form validation, and controlling modal visibility. We explore how to handle state changes with event handlers like `onClick`, `onChange`, and how React re-renders components based on those changes. You'll also understand the concept of immutability and why it matters in state management. By the end of this post, you’ll know how to effectively pass data and control behavior between components using props and state, giving you the foundation to build more advanced and dynamic React applications."
  },
  {
    id: 15,
    title: "React Hooks Overview",
    image: "./images/img_1.jpg",
    category: "react",
    author: "Neha",
    description: "React Hooks revolutionized functional components by allowing them to manage state and lifecycle features without writing class components. Introduced in React 16.8, hooks provide a simpler, cleaner way to build complex logic into your UI without relying on classes. This blog covers the most commonly used hooks—`useState`, `useEffect`, and `useRef`. The `useState` hook allows you to add local state to functional components. It returns a pair: the current state value and a function to update it. `useEffect` is used for handling side effects like fetching data, setting up subscriptions, or manually changing the DOM. It replaces lifecycle methods such as `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount` from class components. You’ll learn how dependency arrays control when effects run and how to clean up side effects using return functions. `useRef` lets you persist values between renders without triggering a re-render. It’s often used to reference DOM elements directly or store mutable values like timers. This blog also introduces advanced hooks like `useReducer` for complex state logic, and `useContext` for avoiding prop drilling. Practical examples like a live search input, toggle components, and scroll trackers are included to reinforce each concept. Hooks simplify your code by removing boilerplate and improving reusability. You'll also learn best practices for organizing hooks and creating custom hooks when logic needs to be shared across components. By mastering hooks, you’ll write more modern and efficient React code, making your applications cleaner and easier to maintain."
  },
  {
    id: 16,
    title: "React Router Basics",
    image: "./images/img_2.png",
    category: "react",
    author: "Kabir",
    description: "React Router is a standard routing library for React that allows you to create single-page applications (SPAs) with navigation between different components without refreshing the page. This blog provides a beginner-friendly introduction to React Router v6, its setup, and key features. React Router enables dynamic routing, meaning the route configuration is done within the React component structure rather than in a separate configuration file. You'll learn how to install `react-router-dom`, set up a basic router using `BrowserRouter`, and define routes using the `Routes` and `Route` components. We'll walk through how to create links using the `Link` component, and how `NavLink` can be styled based on the active route. You’ll understand how to pass URL parameters using dynamic routes like `/user/:id` and extract them using the `useParams` hook. Nested routes, route switching, redirecting with `Navigate`, and handling 404 errors using wildcard routes are also covered. The blog features step-by-step examples for building a multi-page layout with Home, About, Contact, and a dynamic User page. You'll also learn about programmatic navigation using the `useNavigate` hook and protecting routes with conditional rendering or higher-order components. React Router significantly enhances user experience by offering fast, smooth transitions between views and maintaining a consistent app state. Whether you're building a blog, e-commerce store, or dashboard, React Router gives you the tools to manage page navigation cleanly and efficiently. By the end of this blog, you'll be equipped to implement routing in any React application with confidence."
  }
];
const BlogProvider=({children})=>{
 const [data,setData]=useState(blogs)
 return(
 <BlogContext.Provider value={[data,setData]}>
    {children}
 </BlogContext.Provider>
 )

}
const useBlog=()=>useContext(BlogContext)
export { useBlog, BlogProvider };
