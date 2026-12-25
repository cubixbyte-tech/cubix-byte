import { section, split } from "./styles";

export function HomeTension() {
  return (
    <section className={`${section} ${split}`}>
      <h2 className="typography-h3 text-balance">
        Ambition rarely arrives as a clean brief
      </h2>
      <div className="typography-body space-y-5 text-foreground">
        <p>
          “Let customers change their own orders” sounds simple. Then you find
          out the warehouse prints a pick list at noon, finance locks invoices
          at three and support tracks exceptions in a spreadsheet.
        </p>
        <p>
          Before anyone draws a new screen, someone has to answer a harder
          question.{" "}
          <strong className="mt-5 block border-l-2 border-primary pl-4 typography-h5 text-balance">
            When is it still safe to change an order?
          </strong>
        </p>
      </div>
    </section>
  );
}
