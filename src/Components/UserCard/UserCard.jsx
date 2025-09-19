import { useState } from "react";
import { Card, Tooltip,Avatar } from "antd";
import {
  HeartOutlined,
  HeartFilled,
  EditOutlined,
  DeleteOutlined,
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
} from "@ant-design/icons";

import './UserCard.css'



const { Meta } = Card;


export default function UserCard({ user, onEdit, onDeleteUser }) {
  const avatarUrl = `https://api.dicebear.com/6.x/avataaars/svg?seed=${user.username}`;
const [favorite,ChangeFavourite]=useState(false)
const OnToogle=()=>{
ChangeFavourite(!favorite)
}

  const actions = [
    <Tooltip title={favorite ? "Unfavorite" : "Favorite"} key="fav">
      <span onClick={OnToogle}>
        {favorite ? <HeartFilled style={{ color: "red", fontSize: 18 }} /> : <HeartOutlined style={{ fontSize: 18 }} />}
      </span>
    </Tooltip>,
    <Tooltip title="Edit" key="edit">
      <span onClick={() => onEdit && onEdit(user)}>
        <EditOutlined style={{ fontSize: 18 }} />
      </span>
    </Tooltip>,
    <Tooltip title="Delete" key="delete">
      <span onClick={() =>onDeleteUser(user.id)}>
        <DeleteOutlined style={{ fontSize: 18 }} />
      </span>
    </Tooltip>,
  ];

  return (
    <Card
      className="user-card"
      hoverable
      cover={
        <div className="user-card-cover">
          <Avatar src={avatarUrl} alt={user.name}
      size={120}
      style={{ backgroundColor: "#f0f2f5" }} />
        </div>
      }
      actions={actions}
    >
      <Meta
        title={<div className="user-name">{user.name}</div>}
        description={
          <div className="user-details">
            <div className="detail-row">
              <MailOutlined className="detail-icon" />
              <a href={`mailto:${user.email}`} className="detail-text">{user.email}</a>
            </div>

            <div className="detail-row">
              <PhoneOutlined className="detail-icon" />
              <span className="detail-text">{user.phone}</span>
            </div>

            <div className="detail-row">
              <GlobalOutlined className="detail-icon" />
              <a
                className="detail-text"
                href={user.website ? `http://${user.website}` : "#"}
                target="_blank"
                rel="noreferrer"
              >
                {user.website}
              </a>
            </div>

            <div className="detail-row small">
              <strong>Company:</strong> <span className="detail-text">{user.company?.name}</span>
            </div>

            <div className="detail-row small">
              <strong>City:</strong> <span className="detail-text">{user.address?.city}</span>
            </div>
          </div>
        }
      />
    </Card>
  );
}
