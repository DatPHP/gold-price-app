type Props = {
    data: any[];
  };
  
  export default function GoldTable({ data }: Props) {
    return (
      <table className="w-full border">
        <thead>
          <tr>
            <th>Loại</th>
            <th>Giá</th>
            <th>Tiền tệ</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.type}</td>
              <td>{item.price}</td>
              <td>{item.currency}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }