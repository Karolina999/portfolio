const BOX = { width: 200, height: 64 };
const GAP = { x: 40, y: 66 };
const MARGIN = { x: 30, y: 42 };

/** Table names by row, placed so that no lines cross. */
const rows = [
  ["Steps", "UserComments", "Users", "ShoppingLists"],
  ["Recipes", "WatchedRecipes", "Planners", "ProductFromLists"],
  [
    "ProductFromRecipes",
    "PlannerRecipes",
    "ProductFromPlanners",
    "Ingredients",
  ],
];
const main = ["Recipes", "Users", "Planners", "ShoppingLists", "Ingredients"];

const relations = [
  ["Recipes", "Steps"],
  ["Recipes", "UserComments"],
  ["Recipes", "WatchedRecipes"],
  ["Recipes", "ProductFromRecipes"],
  ["Recipes", "PlannerRecipes"],
  ["Users", "UserComments"],
  ["Users", "WatchedRecipes"],
  ["Users", "Planners"],
  ["Users", "ShoppingLists"],
  ["Planners", "PlannerRecipes"],
  ["Planners", "ProductFromPlanners"],
  ["ShoppingLists", "ProductFromLists"],
  ["Ingredients", "ProductFromLists"],
  ["Ingredients", "ProductFromPlanners"],
];

const width = MARGIN.x * 2 + BOX.width * 4 + GAP.x * 3;
const height = MARGIN.y * 2 + BOX.height * 3 + GAP.y * 2;

const tables = rows.flatMap((names, row) =>
  names.map((name, column) => ({
    name,
    x: MARGIN.x + column * (BOX.width + GAP.x),
    y: MARGIN.y + row * (BOX.height + GAP.y),
  })),
);

function center(name: string) {
  const table = tables.find((item) => item.name === name) ?? tables[0];
  return { x: table.x + BOX.width / 2, y: table.y + BOX.height / 2 };
}

const users = center("Users");
const recipes = center("Recipes");
const ingredients = center("Ingredients");
const products = center("ProductFromRecipes");

const lines = [
  ...relations.map(([from, to]) => {
    const start = center(from);
    const end = center(to);
    return `M${start.x} ${start.y}L${end.x} ${end.y}`;
  }),
  // These two go around the other tables.
  `M${users.x} ${users.y}V16H10V${recipes.y}H${recipes.x}`,
  `M${ingredients.x} ${ingredients.y}V${height - 16}H${products.x}V${products.y}`,
];

type DatabaseDiagramProps = {
  /** Without a label the diagram is a decoration. */
  label?: string;
  className?: string;
};

/** Tables of the Culinary Planner database and the relations between them. */
export function DatabaseDiagram({ label, className }: DatabaseDiagramProps) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
    >
      <path
        d={lines.join("")}
        fill="none"
        strokeWidth="2.5"
        strokeLinejoin="round"
        className="stroke-accent"
      />
      {tables.map(({ name, x, y }) => (
        <g key={name}>
          {/* The dark theme fills are see-through, so this hides the lines. */}
          <rect
            x={x}
            y={y}
            width={BOX.width}
            height={BOX.height}
            rx="14"
            className="fill-surface"
          />
          <rect
            x={x}
            y={y}
            width={BOX.width}
            height={BOX.height}
            rx="14"
            strokeWidth="2"
            className={
              main.includes(name)
                ? "fill-pink stroke-ink"
                : "fill-tint stroke-ink"
            }
          />
          <text
            x={x + BOX.width / 2}
            y={y + BOX.height / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="17"
            className="fill-ink font-display font-semibold"
          >
            {name}
          </text>
        </g>
      ))}
    </svg>
  );
}
