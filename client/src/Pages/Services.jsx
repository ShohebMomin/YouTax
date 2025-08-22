import React, { useState, useEffect } from "react";
import Herosection from "../Components/Herosection";
import ReactMarkdown from "react-markdown";
import { useParams } from "react-router-dom";
import remarkGfm from "remark-gfm";

const Services = () => {
  const [data, setData] = useState([]);
  const { id } = useParams();
  useEffect(() => {
    fetch(`/blogs/${id}.json`)
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.log("loading data error: ", err));
  }, [id]);

  const blog = data.find((b) => b.id === id);

  if (!blog)
    return (
      <div
        role="status"
        className="flex justify-center items-center w-screen h-screen"
      >
        <svg
          aria-hidden="true"
          class="inline w-20 h-20 text-gray-200 animate-spin dark:text-gray-600 fill-yellow-400"
          viewBox="0 0 100 101"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
            fill="currentColor"
          />
          <path
            d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
            fill="currentFill"
          />
        </svg>
        <span className="sr-only">Loading...</span>
      </div>
    );
  const renderContent = (section) => {
    return (
      <>
        {section.content && (
          <ReactMarkdown
            children={blog.content}
            remarkPlugins={[remarkGfm]}
            components={{
              br: () => (
                <>
                  <br />
                </>
              ),
              p: ({ node, ...props }) => <p {...props} />,
              a: ({ node, ...props }) => (
                <a {...props} target="_blank" rel="noopener noreferrer">
                  {props.children}
                </a>
              ),
            }}
            skipHtml={false}
          >
            {section.content}
          </ReactMarkdown>
        )}
        {section.points && (
          <ul className="list-decimal list-inside mt-2 text-left">
            {section.points.map((point, i) => {
              if (typeof point === "string") {
                return (
                  <li key={i}>
                    <ReactMarkdown
                      components={{
                        p: ({ node, ...props }) => <span {...props} />,
                      }}
                    >
                      {point}
                    </ReactMarkdown>
                  </li>
                );
              }
              if (point.conditions) {
                return (
                  <li key={i}>
                    <strong>{point.type}:</strong>
                    <ul className="list-decimal list-inside ml-4">
                      {point.conditions.map((cond, j) => (
                        <li key={j}>
                          <ReactMarkdown
                            components={{
                              p: ({ node, ...props }) => <span {...props} />, // this line removes <p>
                            }}
                          >
                            {cond}
                          </ReactMarkdown>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              }
              return null;
            })}
          </ul>
        )}
      </>
    );
  };
  const getSectionStyle = (index, total, section) => {
    // first two sections
    if (total >= 4) {
      if (index === 0 && index < 1) {
        return {
          section: `text-black text-center ${
            section.points ? "text-left" : "text-center"
          }`,
          heading: "text-blue-900",
        };
      }
      // last two sections
      if (index >= 1 && index < total - 2) {
        return {
          section: `bg-blue-900 text-white  ${
            section.points ? "text-left" : "text-center"
          }`,
          heading: "text-white",
        };
      }
    }
    // default
    return {
      section: `bg-white text-black ${
        section.points ? "text-left" : "text-center"
      }`,
      heading: "text-blue-900",
    };
  };

  return (
    <>
      <Herosection title={blog.title} subtitle={blog.subtitle} />
      {/* Intro section  */}
      <section className="grid md:grid-cols-2 md:m-5 ">
        <div className="md:h-[60vh] md:p-0 p-2 items-center relative flex justify-center">
          <div className="z-40 md:w-[40vw] md:h-[55vh] rounded-xl overflow-hidden">
            <img className="w-full h-full" src={blog.img} alt="image2" />
          </div>
          <div className="md:w-[40vw] md:h-[55vh] md:flex hidden absolute bg-amber-300  md:left-22 md:top-9 rounded-xl"></div>
        </div>
        <div className=" text-center p-10 md:px-10 space-y-2">
          <h1 className="md:text-5xl font-semibold text-blue-900">
            {blog.subtitle}
          </h1>
          <ReactMarkdown>{blog.content}</ReactMarkdown>
        </div>
      </section>

      <section>
        {blog.sections?.map((section, index) => {
          const styles = getSectionStyle(index, blog.sections.length, section);
          return (
            <div
              key={index}
              className={`md:px-28  leading-8 p-5 ${styles.section}`}
            >
              <h2 className={`text-2xl font-semibold ${styles.heading}`}>
                {section.heading}
              </h2>
              {renderContent(section)}
            </div>
          );
        })}
      </section>
    </>
  );
};

export default Services;
