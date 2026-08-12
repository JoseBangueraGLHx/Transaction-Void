import React, { useState } from "react";
import { Typography, Card } from "antd";
import SearchFilterCard from "./searchFilterCard";
import AccountIdDrawer from "../drawers/accountIdDrawer";
import { Layout } from "antd";
import { Content } from "antd/es/layout/layout";
import DynamicBreadcrumb from "../menu/navigationBreadCrumd";

// Constantes
const STYLES = {
  layout: {
    minHeight: "100vh",
    backgroundColor: "#f0f2f5",
  },
  content: {
    padding: 24,
  },
  card: {
    marginBottom: 24,
  },
  alert: {
    marginBottom: 16,
    fontSize: 21,
  },
  emptyState: {
    textAlign: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
  },
  emptyStateText: {
    color: "#999",
  },
};

const { Text } = Typography;

const TransactionInquiry = () => {
  const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);

  // Metodo para setear account seleccionado del drawer
  const handleConfirmAccount = (accountData) => {
    setSelectedAccount(accountData);
  };

  return (
    <Layout style={STYLES.layout}>
      <Content style={STYLES.content}>
        <DynamicBreadcrumb pageName="Transaction Inquiry" />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Search Filter Section */}
          <Card title="Search or Filter" style={STYLES.card}>
            <SearchFilterCard
              onOpenAccountDrawer={() => setAccountDrawerOpen(true)}
              selectedAccount={selectedAccount}
            />
          </Card>

          {/* Main Content Area: Table or Initial Placeholder */}

          <Card
            bordered={false}
            style={{
              borderRadius: 8,
              boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
              textAlign: "center",
              padding: "36px 24px",
              backgroundColor: "#FFFFFF",
            }}
          >
            <Text type="secondary" style={{ fontSize: 13 }}>
              Enter search criteria and click Apply to view transactions
            </Text>
          </Card>

          {/* Account ID Selection Drawer (drawer1.png & drawer2.png) */}
          <AccountIdDrawer
            open={accountDrawerOpen}
            onClose={() => setAccountDrawerOpen(false)}
            onConfirm={handleConfirmAccount}
          />
        </div>
      </Content>
    </Layout>
  );
};

export default TransactionInquiry;
