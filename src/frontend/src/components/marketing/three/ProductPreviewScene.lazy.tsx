import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, RoundedBox, Text } from '@react-three/drei';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { GlassPanel } from '../ui/GlassPanel';
import { productPreviewData } from '../content/productPreview';

function MockupScreen({ position, rotation, title }: { position: [number, number, number]; rotation: [number, number, number]; title: string }) {
  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[2, 3, 0.1]} radius={0.1}>
        <meshStandardMaterial color="#1a1a2e" metalness={0.5} roughness={0.5} />
      </RoundedBox>
      <Text
        position={[0, 1.2, 0.06]}
        fontSize={0.15}
        color="#4a9eff"
        anchorX="center"
        anchorY="middle"
      >
        {title}
      </Text>
    </group>
  );
}

function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} color="#8b5cf6" intensity={0.5} />
      
      <MockupScreen position={[-3, 0, 0]} rotation={[0, 0.3, 0]} title="Mobile App" />
      <MockupScreen position={[0, 0.5, 0]} rotation={[0, 0, 0]} title="Analytics" />
      <MockupScreen position={[3, 0, 0]} rotation={[0, -0.3, 0]} title="Investments" />
      
      <OrbitControls 
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1}
      />
    </>
  );
}

export default function ProductPreviewScene() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<'mobile' | 'analytics' | 'investments'>('mobile');

  if (prefersReducedMotion) {
    return (
      <GlassPanel className="w-full h-full">
        <div className="flex gap-2 mb-6">
          {(['mobile', 'analytics', 'investments'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeTab === tab ? 'bg-primary text-primary-foreground' : 'bg-secondary/50'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {activeTab === 'mobile' && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Balance: {productPreviewData.mobileApp.balance}</h3>
              <div className="space-y-2">
                {productPreviewData.mobileApp.recentTransactions.map((tx, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-secondary/30 rounded">
                    <div>
                      <div className="font-medium">{tx.name}</div>
                      <div className="text-sm text-foreground/60">{tx.date}</div>
                    </div>
                    <div className={tx.amount > 0 ? 'text-primary' : 'text-foreground'}>
                      ${Math.abs(tx.amount).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Spending by Category</h3>
              <div className="space-y-3">
                {productPreviewData.analytics.spending.map((item) => (
                  <div key={item.category}>
                    <div className="flex justify-between mb-1">
                      <span>{item.category}</span>
                      <span className="text-foreground/70">${item.amount}</span>
                    </div>
                    <div className="w-full bg-secondary/30 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'investments' && (
            <div>
              <h3 className="text-2xl font-bold mb-2">Total Value: {productPreviewData.investments.totalValue}</h3>
              <p className="text-primary mb-4">{productPreviewData.investments.change}</p>
              <div className="space-y-3">
                {productPreviewData.investments.holdings.map((holding) => (
                  <div key={holding.name} className="p-3 bg-secondary/30 rounded">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{holding.name}</span>
                      <span>{holding.allocation}%</span>
                    </div>
                    <div className="text-foreground/70">${holding.value.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </GlassPanel>
    );
  }

  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
      <Scene3D />
    </Canvas>
  );
}
