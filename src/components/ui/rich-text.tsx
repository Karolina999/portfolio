type RichTextProps = {
  /** Words between double asterisks are bold, as in Markdown. */
  text: string;
};

/** Text from the dictionary with important words in bold. */
export function RichText({ text }: RichTextProps) {
  return text.split("**").map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}
