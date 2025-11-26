interface HeaderProps {
  title: string;
}

export default function Header(props: HeaderProps) {
  return <h2>{props.title}</h2>;
}
