import { Button } from "flowbite-react";
import type { FC, PropsWithChildren } from "react";
import { FaGithub } from "react-icons/fa";

export interface BlockSectionProps extends PropsWithChildren {
  description: string;
  githubLink: string;
  title: string;
 
}

const BlockSection: FC<BlockSectionProps> = function ({
  children,
  description,
  githubLink,

  title,
}) {
  return (
    <section className="mb-4 max-w-screen-2xl mx-auto pt-4 pr-4">
      <div className=" flex flex-col gap-3 md:flex-row items-center md:justify-between md:space-x-4">
        <div>
          <header>
            <h2 className="mb-1  text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
              {title}
            </h2>
          </header>
          <p className="text-lg  text-gray-500 dark:text-gray-400 whitespace-normal  lg:mb-0 max-w-2xl" >
            {description}
          </p>
        </div>
       
      </div>

    </section>
  );
};

export default BlockSection;
