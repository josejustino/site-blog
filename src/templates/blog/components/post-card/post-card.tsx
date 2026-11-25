import Image from "next/image";
import Link from "next/link";

type Author = {
  name: string;
  avatar: string;
};

type PostCardProps = {
  slug: string;
  title: string;
  description: string;
  image: string;
  date: string;
  author: Author;
};

export const PostCard = ({
  author,
  date,
  description,
  image,
  slug,
  title,
}: PostCardProps) => {
  return (
    <Link
      href={`/blog/${slug}`}
      className="w-full max-w-2xl rounded-[12px] border border-gray-400 bg-gray-600 overflow-hidden transition-all duration-300 hover:border hover:border-blue-300"
    >
      {/* Post Content */}
      <div className="p-2 rounded-md overflow-hidden">
        {/* Image Container */}
        <div className="relative">
          {/* Date Container */}
          <div className="absolute top-0 right-0 px-3 py-1 bg-gray-600 backdrop-blur-sm rounded-bl-[10px]">
            <span className="text-body-xs text-gray-300">{date}</span>
          </div>

          <Image
            src={image}
            alt={title}
            width={288}
            height={144}
            className="w-full h-40 object-cover object-center rounded-t-[8px]"
          />
        </div>

        {/* Post Info */}
        <div className="px-2 mt-4 space-y-4">
          <h2 className="text-heading-xs text-gray-100 line-clamp-3">
            {title}
          </h2>

          <p className="text-gray-300 text-body-xs line-clamp-3">
            {description}
          </p>

          {/* Post Footer */}
          <div className="flex items-center gap-3 border-t border-gray-400 py-4">
            <div className="relative h-5 w-5 md:h-6 md:w-6 overflow-hidden rounded-full border-blue-200 border">
              <Image
                src={author?.avatar}
                alt={author?.name}
                fill
                className="object-cover rounded-md"
              />
            </div>

            <span className="text-body-sx text-gray-300">{author?.name}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};
