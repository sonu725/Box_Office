export default function AppTitle(props) {
  const {
    title = 'BOX-Office',
    subtitle = 'Are you looking for Movies or actors',
  } = props;

  return (
    <div>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}
